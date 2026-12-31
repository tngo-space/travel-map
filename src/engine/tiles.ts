import { FetchSource, PMTiles, ResolvedValueCache } from 'pmtiles'
import regions from './regions.json'

type Reader = (z: number, x: number, y: number, signal: AbortSignal) => Promise<ArrayBuffer | undefined>
interface Archives { world: Reader; regions: Reader[]; remote: Reader }
interface TileOptions { deadline?: AbortSignal; onFallback?: () => void }

export async function readTile(archives: Archives, z: number, x: number, y: number, signal: AbortSignal, options: TileOptions = {}) {
  signal.throwIfAborted()
  for (const read of z<=6 ? [archives.world] : archives.regions) {
    try {
      const data = await read(z,x,y,signal)
      signal.throwIfAborted()
      if (data) return data
    } catch { signal.throwIfAborted() }
  }
  if (z<=6) return
  try {
    const budget = options.deadline ?? AbortSignal.timeout(5000)
    return await archives.remote(z,x,y,AbortSignal.any([signal,budget]))
  } catch {
    signal.throwIfAborted()
    // Only transient failures should invalidate a cached ancestor. A genuine
    // hole in the source (e.g. open ocean) needs no further network attempts.
    options.onFallback?.()
  }
}

export function dailyBuilds(now: number) {
  return Array.from({length: 5}, (_,i) => {
    const key = new Date(now-i*86400000).toISOString().slice(0,10).replaceAll('-','')
    return 'https://build.protomaps.com/'+key+'.pmtiles'
  })
}

// Sharing discovery should never make cancellation wait on another tile.
function abortable<T>(promise: Promise<T>, signal: AbortSignal) {
  signal.throwIfAborted()
  return new Promise<T>((resolve,reject)=>{
    const abort = () => reject(signal.reason)
    signal.addEventListener('abort',abort,{once:true})
    promise.then(resolve,reject).finally(()=>signal.removeEventListener('abort',abort))
  })
}

function limit(max: number) {
  let active = 0
  const queue = new Set<() => void>()
  return async <T>(signal: AbortSignal, work: () => Promise<T>) => {
    signal.throwIfAborted()
    if (active >= max) {
      await new Promise<void>((resolve,reject)=>{
        const abort = () => { queue.delete(start); reject(signal.reason) }
        const start = () => { queue.delete(start); signal.removeEventListener('abort',abort); resolve() }
        queue.add(start)
        signal.addEventListener('abort',abort,{once:true})
      })
    } else active++
    try {
      signal.throwIfAborted()
      return await work()
    } finally {
      const next = queue.values().next().value
      if (next) next()
      else active--
    }
  }
}

class RemoteSource extends FetchSource {
  override getBytes(offset: number, length: number, signal?: AbortSignal, etag?: string) {
    const timeout = AbortSignal.timeout(3600)
    return super.getBytes(offset, length, signal ? AbortSignal.any([timeout,signal]) : timeout, etag)
  }
}

async function discover() {
  const start = Date.now()
  for (const url of dailyBuilds(start)) {
    if (Date.now()-start > 4500) break
    // Cache only successful directory reads. A rejected shared directory
    // promise would otherwise poison all retries for that part of the map.
    const archive = new PMTiles(new RemoteSource(url),new ResolvedValueCache())
    try {
      await archive.getHeader()
      return archive
    } catch { /* Daily archives may not have been published yet. */ }
  }
  throw Error('No daily archive available')
}

// build.protomaps.com rejects cross-origin reads from every other site, so a
// hosted copy relies on its bundled regions instead of retrying doomed requests.
export const remoteAllowed = (origin?: string) => !origin || origin === 'http://localhost:5173'

function createRemote(): Reader {
  const run = limit(5)
  let discovery: ReturnType<typeof discover> | undefined
  let expires = 0
  return async (z,x,y,signal) => {
    signal.throwIfAborted()
    if (!remoteAllowed(globalThis.location?.origin)) return
    if (!navigator.onLine) throw Error('Offline')
    const delays = [0,140,380]
    for (const [attempt,delay] of delays.entries()) {
      if (delay) await abortable(new Promise<void>(r=>setTimeout(r,delay)),signal)
      if (!discovery || Date.now() >= expires) {
        expires = Date.now()+3_600_000
        discovery = discover().catch(error=>{
          discovery = undefined
          throw error
        })
      }
      try {
        const archive = await abortable(discovery,signal)
        return await run(signal,async () => (await archive.getZxy(z,x,y,signal))?.data)
      } catch (error) {
        signal.throwIfAborted()
        if (attempt===delays.length-1) throw error
      }
    }
  }
}

// Check intersection, not the tile center: an extract includes edge tiles.
function intersects(bbox: number[], z: number, x: number, y: number) {
  const n = 2**z
  const row = (lat: number) => n*(.5-Math.asinh(Math.tan(lat*Math.PI/180))/(2*Math.PI))
  return x+1>n*(.5+bbox[0]!/360) && x<n*(.5+bbox[2]!/360) &&
    y+1>row(bbox[3]!) && y<row(bbox[1]!)
}

export function createArchives(root: string): Archives {
  const local = (name: string, bbox?: number[], maxZoom=11): Reader => {
    const archive = new PMTiles(root+name+'.pmtiles')
    return async (z,x,y,signal) => {
      if (z>maxZoom || (bbox && !intersects(bbox,z,x,y))) return
      return (await archive.getZxy(z,x,y,signal))?.data
    }
  }
  return {
    world: local('world'),
    regions: regions.map(r=>local(r.name,r.bbox,r.maxZoom)),
    remote: createRemote(),
  }
}
