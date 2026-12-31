import { layers, namedFlavor } from '@protomaps/basemaps'
import { AJAXError, addProtocol, removeProtocol, setWorkerUrl, type Map as LibreMap, type StyleSpecification } from 'maplibre-gl'
import type { Timeline } from './timeline'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import type { MapTheme } from '../types'
import { createArchives, readTile } from './tiles'

export const root = new URL(import.meta.env.BASE_URL+'map/', document.baseURI).href
export const palette = {
  light: { sea:'#77cbd5', land:'#eeecd4', wood:'#bedbb7', border:'#998f73', road:'#fffef8', label:'#706b57' },
  dark: { sea:'#0b203b', land:'#234c59', wood:'#2e655f', border:'#86aaaa', road:'#6f9698', label:'#b1c9c4' },
}

// Use one exclusion zone per story, sized at the widest view. Per-frame
// source or filter edits would relayout the text while the camera moves.
export function keepPinsClear(map: LibreMap, story: Timeline) {
  const coordinates = story.project.legs.flatMap(l => [[l.from.lng,l.from.lat],[l.to.lng,l.to.lat]])
  const overview = story.at(0).camera.zoom
  for (const [kind,min] of [['country',2],['region',7]] as const) {
    const metres = 510*40075017/(512*2**Math.max(min,overview-.25))
    map.setFilter('places_'+kind,coordinates.length ? [
      'all', ['==',['get','kind'],kind],
      ['>', ['distance',{type:'MultiPoint',coordinates}], metres],
    ] : ['==','kind',kind])
  }
}

function style(theme: MapTheme, prefix: string): StyleSpecification {
  const c = palette[theme]
  const keep = new Set(['background','earth','landcover','landuse_park','water','water_river',
    'roads_highway','roads_major','boundaries_country','boundaries','places_country','places_region'])
  const chosen = layers('atlas', namedFlavor(theme), {lang:'vi'}).filter(l => keep.has(l.id))
  for (const layer of chosen) {
    const id = layer.id
    if (layer.type === 'background') layer.paint = {'background-color':c.sea}
    if (layer.type === 'fill') {
      if (id === 'earth' || id === 'water') layer.paint = {'fill-color': id==='earth'?c.land:c.sea}
      // Coarse landcover disappears at z7. Keep its tint subtle and fade it
      // before that cutoff as local park polygons take over.
      else if (id === 'landcover') layer.paint = {
        'fill-color':c.wood, 'fill-opacity':['interpolate',['linear'],['zoom'],3,.16,7,0],
      }
      else layer.paint = {...layer.paint, 'fill-color':c.wood}
    }
    if (layer.type === 'line') {
      if (id.startsWith('boundaries')) {
        const country = id === 'boundaries_country'
        layer.paint = {'line-color':c.border,'line-width':country ? 2.2 : 1.2,'line-opacity':country ? .82 : .48}
        if (!country) layer.minzoom = 6
      } else if (id === 'water_river') layer.paint = {...layer.paint,'line-color':c.sea}
      else layer.paint = {...layer.paint,'line-color':c.road,'line-opacity':.72}
    }
    if (layer.type === 'symbol') {
      const country = id === 'places_country'
      layer.minzoom = country ? 2 : 7
      layer.maxzoom = country ? 7 : 10
      layer.layout = {
        'text-font':['Noto Sans Medium'],
        'text-field':['coalesce',['get','name:vi'],['get','name:en'],''],
        'text-transform':'uppercase', 'text-size':country ? 23 : 20,
        'text-letter-spacing':.14, 'text-padding':65, 'text-max-width':12,
        'symbol-sort-key':['coalesce',['get','min_zoom'],10],
      }
      layer.paint = {'text-color':c.label,'text-opacity':.78,'text-halo-color':c.land,'text-halo-width':1.6}
    }
  }
  return {
    version:8, sources:{atlas:{type:'vector',url:prefix+'atlas'}}, layers:chosen,
    glyphs:root+'fonts/{fontstack}/{range}.pbf', sprite:root+'sprites/'+theme,
    transition:{duration:0,delay:0},
  }
}

// MapLibre defers inline style and inline source initialization to a browser
// animation frame. Protocol URLs take its asynchronous request path instead.
let nextMap = 0
export function registerAtlas() {
  setWorkerUrl(workerUrl)
  // Scope deadlines and sparse-tile bookkeeping to this map. A preview in
  // another renderer must not consume an export's request budget.
  const protocol = 'story'+(++nextMap)
  const prefix = protocol+'://'
  const archives = createArchives(root)
  const stale = new Map<string,number>()
  let deadline: AbortSignal | undefined
  let lastExport: AbortSignal | undefined
  addProtocol(protocol, async ({url}, {signal}) => {
    if (url === prefix+'atlas') return {data:{
      tiles:[prefix+'tile/{z}/{x}/{y}'], minzoom:0, maxzoom:11, sparse:true,
    }}
    if (url.startsWith(prefix+'style/')) return {data:style(url.endsWith('dark')?'dark':'light',prefix)}
    const key = url.slice((prefix+'tile/').length)
    const [z,x,y] = key.split('/').map(Number)
    let fallback = false
    const exact = deadline !== undefined
    const data = await readTile(archives,z!,x!,y!,signal,{
      deadline, onFallback:()=>{fallback=true},
    })
    if (fallback) stale.set(key,exact && navigator.onLine ? Date.now()+10_000 : 0)
    else stale.delete(key)
    // Sparse vector sources handle protocol 404s internally by cropping and
    // overzooming the nearest available parent, including the local world.
    if (!data) throw new AJAXError(404,'Use parent',url,new Blob())
    return {data}
  })

  // MapLibre treats a sliced parent as a successfully loaded child. Explicitly
  // refresh visible transient misses, including ones restored from its cache.
  function refresh(map: LibreMap, force = false) {
    if (!stale.size || !navigator.onLine || !map.getSource('atlas')) return false
    const now = Date.now()
    const tiles = map.coveringTiles({tileSize:512,maxzoom:11}).map(t=>t.canonical)
      .filter(({z,x,y})=>{
        const key=z+'/'+x+'/'+y
        const due=stale.get(key)
        if (due===undefined || (!force && due>now)) return false
        stale.set(key,now+10_000)
        return true
      })
    if (!tiles.length) return false
    map.refreshTiles('atlas',tiles)
    return true
  }

  return {
    prefix, refresh,
    get degraded() { return stale.size>0 },
    begin(signal: AbortSignal, exportSignal?: AbortSignal) {
      // setProject also uses renderAt for its initial preview. An export
      // starting immediately afterwards gets a fresh chance at every miss.
      if (exportSignal && lastExport!==exportSignal) {
        lastExport=exportSignal
        for (const key of stale.keys()) stale.set(key,0)
      }
      // A single window covers queue time, retries and all sparse ancestors.
      deadline = AbortSignal.any([signal,AbortSignal.timeout(9000)])
      return deadline
    },
    end(frame: AbortSignal) { if (deadline===frame) deadline=undefined },
    dispose() { removeProtocol(protocol) },
  }
}
