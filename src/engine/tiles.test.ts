import { PMTiles } from 'pmtiles'
import { afterEach, expect, it, vi } from 'vitest'
import { createArchives, dailyBuilds, readTile, remoteAllowed } from './tiles'

it('probes daily builds in UTC across year boundaries', () => {
  expect(dailyBuilds(Date.UTC(2027,0,1)).slice(0,2)).toEqual([
    'https://build.protomaps.com/20270101.pmtiles', 'https://build.protomaps.com/20261231.pmtiles',
  ])
})

it('reads local archives before going online and propagates cancellation', async () => {
  const signal = new AbortController().signal
  const world = vi.fn(async () => new ArrayBuffer(1))
  const vietnam = vi.fn(async () => new ArrayBuffer(2))
  const remote = vi.fn(async () => new ArrayBuffer(3))
  const sources = {world,regions:[vietnam],remote}
  expect((await readTile(sources,6,5,7,signal))?.byteLength).toBe(1)
  expect(vietnam).not.toHaveBeenCalled()
  expect((await readTile(sources,10,5,7,signal))?.byteLength).toBe(2)
  expect(remote).not.toHaveBeenCalled()
  const missing = {...sources, regions:[async () => undefined]}
  expect((await readTile(missing,9,10,8,signal))?.byteLength).toBe(3)
  const offline = {...missing, remote: async () => {throw new TypeError('Offline')}}
  expect(await readTile(offline,9,10,8,signal)).toBeUndefined()
  await expect(readTile(offline,9,10,8,AbortSignal.abort())).rejects.toMatchObject({name:'AbortError'})
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

it('does not disable other tiles after a single tile fails', async () => {
  vi.stubGlobal('navigator',{onLine:true})
  const header=vi.spyOn(PMTiles.prototype,'getHeader').mockResolvedValue({} as Awaited<ReturnType<PMTiles['getHeader']>>)
  const bytes=new ArrayBuffer(1)
  const tile=vi.spyOn(PMTiles.prototype,'getZxy').mockImplementation(async (_z,x)=>{
    if (x===20) throw Error('connection reset')
    return {data:bytes}
  })
  const {remote}=createArchives('http://local/')
  const signal=new AbortController().signal
  await expect(remote(9,20,9,signal)).rejects.toThrow('connection reset')
  expect(await remote(9,21,9,signal)).toBe(bytes)
  expect(header).toHaveBeenCalledTimes(1)
  expect(tile.mock.calls.filter(([,x])=>x===20).length).toBeGreaterThan(1)
})

it.each([
  ['japan',139.69,35.68], ['korea',126.98,37.57], ['shanghai',120.15,30.28], ['vietnam',105.85,21.03],
] as const)('reads %s detail locally at z11, even offline', async (name,lng,lat)=>{
  vi.stubGlobal('navigator',{onLine:false})
  const sources=createArchives('http://local/')
  const spy=vi.spyOn(PMTiles.prototype,'getZxy').mockResolvedValue({data:new ArrayBuffer(7)})
  const x=Math.floor((lng+180)/360*2048)
  const y=Math.floor((.5-Math.asinh(Math.tan(lat*Math.PI/180))/(2*Math.PI))*2048)
  expect((await readTile(sources,11,x,y,new AbortController().signal))?.byteLength).toBe(7)
  expect(spy.mock.contexts.map(archive=>(archive as PMTiles).source.getKey())).toEqual(['http://local/'+name+'.pmtiles'])
})

it('retries an interrupted range and uses the new data instead of a cached parent', async ()=>{
  vi.stubGlobal('navigator',{onLine:true})
  vi.spyOn(PMTiles.prototype,'getHeader').mockResolvedValue({} as Awaited<ReturnType<PMTiles['getHeader']>>)
  const bytes=new ArrayBuffer(5)
  const tile=vi.spyOn(PMTiles.prototype,'getZxy').mockRejectedValueOnce(Error('timeout')).mockResolvedValue({data:bytes})
  const onFallback=vi.fn()
  const result=await readTile(createArchives('http://local/'),9,20,9,new AbortController().signal,{onFallback})
  expect(result).toBe(bytes)
  expect(tile).toHaveBeenCalledTimes(2)
  expect(onFallback).not.toHaveBeenCalled()
})

it('tracks transient fallbacks but does not refresh legitimate sparse holes', async ()=>{
  const signal=new AbortController().signal
  const onFallback=vi.fn()
  const empty=async()=>undefined
  const sources={world:empty,regions:[],remote:empty}
  await readTile(sources,10,500,300,signal,{onFallback})
  expect(onFallback).not.toHaveBeenCalled()
  await readTile({...sources,remote:async()=>{throw Error('interrupted')}},10,500,300,signal,{onFallback})
  expect(onFallback).toHaveBeenCalledOnce()
})

it('limits concurrent requests and promptly cancels work waiting for a slot',async ()=>{
  vi.stubGlobal('navigator',{onLine:true})
  vi.spyOn(PMTiles.prototype,'getHeader').mockResolvedValue({} as Awaited<ReturnType<PMTiles['getHeader']>>)
  const {remote}=createArchives('http://local/')
  const releases: (()=>void)[]=[]
  const tile=vi.spyOn(PMTiles.prototype,'getZxy').mockImplementation(()=>new Promise(resolve=>{
    releases.push(()=>resolve(undefined))
  }))
  const batch=Array.from({length:5},(_,x)=>remote(9,x,20,new AbortController().signal))
  await vi.waitFor(()=>expect(releases).toHaveLength(5))
  const queued=new AbortController()
  const waiting=remote(9,17,20,queued.signal)
  await new Promise(resolve=>setTimeout(resolve,10))
  expect(tile).toHaveBeenCalledTimes(5)
  queued.abort()
  await expect(waiting).rejects.toMatchObject({name:'AbortError'})
  releases.forEach(release=>release())
  await Promise.all(batch)
  expect(tile).toHaveBeenCalledTimes(5)
})

it('bounds export waits and lets a caller abort during shared discovery',async ()=>{
  vi.stubGlobal('navigator',{onLine:true})
  vi.spyOn(PMTiles.prototype,'getHeader').mockReturnValue(new Promise(()=>{}))
  const archives=createArchives('http://local/')
  const onFallback=vi.fn()
  const cancel=new AbortController()
  const a=readTile(archives,9,17,20,cancel.signal,{onFallback})
  const b=readTile(archives,9,18,20,new AbortController().signal,{deadline:AbortSignal.timeout(25),onFallback})
  cancel.abort()
  await expect(a).rejects.toMatchObject({name:'AbortError'})
  await expect(b).resolves.toBeUndefined()
  expect(onFallback).toHaveBeenCalledOnce()
})

it('only reads daily builds from the origin Protomaps allows', () => {
  expect(remoteAllowed('http://localhost:5173')).toBe(true)
  expect(remoteAllowed('https://tngo-space.github.io')).toBe(false)
})
