import { Map as LibreMap } from 'maplibre-gl'
import { resolveRoute } from '../routing'
import { STORY_HEIGHT, STORY_WIDTH, type MapTheme, type StoryRenderer } from '../types'
import { arc, timeline, type Camera, type Frame, type Timeline } from './timeline'
import { keepPinsClear, palette, registerAtlas, root } from './style'
import { paintStory } from './overlay'

let font: Promise<FontFace> | undefined
function loadFont() {
  font ??= new FontFace('Story', 'url('+root+'BeVietnamPro-Bold.ttf)', {weight:'700'}).load()
    .then(face => { document.fonts.add(face); return face })
  return font
}

function position(map: LibreMap, {x,y,zoom}: Camera) {
  const lat = Math.atan(Math.sinh(Math.PI*(1-2*y)))*180/Math.PI
  map.jumpTo({center:[360*x-180,lat], zoom})
}

// idle also covers glyph placement. Pump redraw ourselves while the browser
// isn't presenting frames, and never leave an abort waiting on a timer.
function settle(map: LibreMap, signal: AbortSignal) {
  return new Promise<void>((resolve,reject) => {
    let timer: number | undefined
    let done = false
    function finish(error?: unknown) {
      done = true
      clearTimeout(timer)
      map.off('idle', idle)
      signal.removeEventListener('abort', abort)
      if (error) reject(error)
      else resolve()
    }
    const idle = () => finish()
    const abort = () => finish(signal.reason)
    const pump = () => {
      try {
        map.redraw()
        if (!done) timer = window.setTimeout(pump, 12)
      } catch (error) { finish(error) }
    }
    map.on('idle', idle)
    signal.addEventListener('abort',abort,{once:true})
    pump()
  })
}

export async function createStoryRenderer(): Promise<StoryRenderer> {
  await loadFont()
  const atlas = registerAtlas()
  const canvas = document.createElement('canvas')
  canvas.width = STORY_WIDTH
  canvas.height = STORY_HEIGHT
  const ctx = canvas.getContext('2d',{alpha:false})!
  const host = document.createElement('div')
  host.style.cssText = 'position:fixed;left:-12000px;top:0;width:1080px;height:1920px;pointer-events:none;overflow:hidden'
  host.setAttribute('aria-hidden','true')
  document.body.append(host)
  let map: LibreMap
  try {
    map = new LibreMap({
      container:host, interactive:false, attributionControl:false, trackResize:false,
      pixelRatio:1, fadeDuration:0, minZoom:-1, maxZoom:12, renderWorldCopies:true,
      transformConstrain:(center,zoom) => ({center,zoom}),
      canvasContextAttributes:{preserveDrawingBuffer:true},
    })
  } catch (error) {
    atlas.dispose()
    host.remove()
    throw error
  }
  let active: Timeline | undefined
  let style: MapTheme | undefined
  let generation = new AbortController()
  let disposed = false
  let loading: Promise<unknown> | undefined
  let preview: Frame | undefined
  let displayed: Frame | undefined
  let retryTimer: number | undefined

  function retryVisible() {
    if (!displayed || !active || disposed) return
    if (atlas.refresh(map,true)) {
      preview = displayed
      map.triggerRepaint()
    }
  }
  window.addEventListener('online', retryVisible)

  function clearRetry() {
    clearTimeout(retryTimer)
    displayed = undefined
  }

  function compose(story: Timeline, frame: Frame) {
    // The map is transparent beyond the poles, which world-wide views can show.
    // Continue the Arctic sea upwards and Antarctica downwards.
    const {sea,land} = palette[story.project.settings.theme]
    ctx.fillStyle = sea
    ctx.fillRect(0,0,STORY_WIDTH,STORY_HEIGHT/2)
    ctx.fillStyle = land
    ctx.fillRect(0,STORY_HEIGHT/2,STORY_WIDTH,STORY_HEIGHT/2)
    ctx.drawImage(map.getCanvas(),0,0)
    paintStory(ctx,story,frame)
    displayed = frame
    clearTimeout(retryTimer)
    if (atlas.degraded && navigator.onLine) retryTimer = window.setTimeout(retryVisible,10_000)
  }
  // A paused scrub can finish fetching its tiles after the last drawAt.
  map.on('idle', () => {
    if (preview && active) compose(active,preview)
    preview = undefined
  })
  const renderer: StoryRenderer = {
    canvas,
    get duration() { return active?.project.settings.duration ?? 0 },
    async setProject(input) {
      if (disposed) throw new Error('Renderer disposed')
      const project = structuredClone(input)
      clearRetry()
      preview = undefined
      generation.abort()
      generation = new AbortController()
      const {signal} = generation
      if (project.settings.theme !== style) {
        active = undefined
        style = project.settings.theme
        loading = Promise.race([map.once('style.load'),map.once('remove')])
        map.setStyle(atlas.prefix+'style/'+style,{diff:false})
      }
      try {
        const routes = await Promise.all(project.legs.map(async leg => {
          try { return await resolveRoute(leg,signal) }
          catch { signal.throwIfAborted(); return arc(leg) }
        }))
        await loading
        if (signal.aborted) return
        active = timeline(project,routes)
        keepPinsClear(map,active)
        await renderer.renderAt(0)
      } catch (error) {
        if (!signal.aborted) throw error
      }
    },
    drawAt(time) {
      if (!active || disposed) return
      preview = undefined
      const frame = active.at(time)
      position(map,frame.camera)
      map.redraw()
      compose(active,frame)
      if (!map.loaded()) preview = frame
    },
    async renderAt(time, external) {
      const signal = external ? AbortSignal.any([generation.signal,external]) : generation.signal
      signal.throwIfAborted()
      if (!active) throw new Error('No story loaded')
      clearRetry()
      preview = undefined
      const story = active
      const frame = story.at(time)
      const deadline = atlas.begin(signal,external)
      try {
        position(map,frame.camera)
        await settle(map,signal)
        signal.throwIfAborted()
        if (!deadline.aborted && atlas.refresh(map)) await settle(map,signal)
        signal.throwIfAborted()
        compose(story,frame)
      } finally { atlas.end(deadline) }
    },
    dispose() {
      if (disposed) return
      disposed = true
      clearRetry()
      window.removeEventListener('online', retryVisible)
      generation.abort()
      map.remove()
      atlas.dispose()
      host.remove()
      active = undefined
    },
  }
  return renderer
}
