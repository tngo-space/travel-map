import { expect, it } from 'vitest'
import { drawSticker, stickerById, stickers } from '../stickers'
import type { Pen } from '../stickers/pen'
import type { StickerDef } from '../stickers/types'
import { createMatcher, candidates, spread } from './matching'
import { decode, encode, sample } from '../data/project'
import { photonPlaces } from '../data/places'
import { arc, timeline } from './timeline'

it('validates the whole catalogue and runs each drawing against a recording pen', () => {
  const countries = new Set<string>()
  expect(stickerById.size).toBe(stickers.length)
  for (const def of stickers) {
    expect(def.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    expect(def.id).not.toBe('none')
    expect(def.label.trim()).toBeTruthy()
    for (const {lat,lng,km} of def.spots) {
      expect(Math.abs(lat)).toBeLessThanOrEqual(90)
      expect(Math.abs(lng)).toBeLessThanOrEqual(180)
      expect(km).toBeGreaterThan(0)
      expect(km).toBeLessThanOrEqual(20000)
    }
    if (def.country !== undefined) {
      expect(def.country).toMatch(/^[A-Z]{2}$/)
      expect(def.country).not.toBe('VN')
      expect(countries.has(def.country),def.country).toBe(false)
      countries.add(def.country)
    }
    for (const t of [0,.8,100]) {
      const calls: unknown[][]=[]
      const record=(...args: unknown[])=>calls.push(args)
      const pen={path:record,line:record,dot:record,star:record,oval:record,
        group:(_x:number,_y:number,_angle:number,draw:()=>void)=>draw()}
      def.draw(pen as unknown as Pen,t)
      expect(calls.length,def.id).toBeGreaterThan(0)
      expect(calls.flat().every(a=>typeof a!=='number'||Number.isFinite(a)),def.id).toBe(true)
    }
  }
  for (const id of ['camera','esports']) expect(stickerById.get(id)?.spots).toEqual([])
  for (const id of ['not-known','__proto__']) drawSticker({} as CanvasRenderingContext2D,id,0,0,150,1)
})

const place = (lng:number,country?:string,countryCode?:string)=>({lat:0,lng,country,countryCode,name:'A'})
const fixture = (id:string,km:number,country?:string):StickerDef=>({
  id,label:id,spots:[{lat:0,lng:1,km}],country,draw:()=>{},
})
const match = createMatcher([fixture('broad',100,'JP'),fixture('narrow',1),fixture('us',5,'US')])
it('prefers the smallest radius, then ISO codes and translated country names', () => {
  expect(match(place(1,'Japan'))?.id).toBe('narrow')
  expect(match(place(1.5,'Japan'))?.id).toBe('broad')
  for (const name of ['Nhật Bản','Japan','NHAT BAN']) expect(match(place(8,name))?.id).toBe('broad')
  for (const name of ['Mỹ','Hoa Kỳ','United States']) expect(match(place(8,name))?.id).toBe('us')
  expect(match(place(8,'Japan','us'))?.id).toBe('us')
  expect(match(place(8,'Việt Nam'))).toBeUndefined()
  const result = photonPlaces({features:[{properties:{name:'A',country:'日本',countrycode:'jp'},geometry:{coordinates:[8,0]}}]})
  expect(match(result[0]!)?.id).toBe('broad')
})
it('suppresses home returns, permits explicit repeats, and tolerates old and unknown choices', () => {
  const home = {lat:35.68,lng:139.69,name:'Home'}
  const legs = [undefined,'camera','camera','none','future',undefined].map((sticker,i)=>({
    ...sample.legs[0]!,id:String(i),from:home,to:i===0?{...home,lng:139.70}:{lat:35.01,lng:135.77,name:'Kyoto'},sticker,
  }))
  const story=decode(encode({...sample,legs}))
  expect(candidates(story.legs).map(c=>[c.index,c.id])).toEqual([[1,'camera'],[2,'camera'],[4,'torii']])
  expect(candidates([{...legs[0]!,sticker:'sakura'}])[0]?.id).toBe('sakura')
})
it('only triggers a country fallback once without suppressing the whole home country', () => {
  const legs=[8,9,10,7].map(lng=>({...sample.legs[0]!,from:place(7,'Japan'),to:place(lng,'Japan')}))
  expect(candidates(legs,match).map(c=>[c.index,c.id])).toEqual([[0,'broad']])
})
it('prefers explicit choices, then spots, then longer legs when time is tight',()=>{
  const options = (['country','spot','spot','manual'] as const).map((kind,index)=>({kind,index,id:String(index)} as const))
  const times=[.1,.2,.3,.4], lengths=[200,10,100,1]
  expect(spread(options.slice(0,3),times,lengths,.1).map(c=>c.id)).toEqual(['2'])
  expect(spread(options,times,lengths,.1).map(c=>c.id)).toEqual(['3'])
})
for(const duration of [15,30,60]) it.each([20,30,40])('preserves motion and exact duration with %i legs in '+duration+'s',n=>{
  const legs=Array.from({length:n},(_,i)=>({...sample.legs[0]!,from:place(i),to:place(i+1),sticker:'camera'}))
  const story=timeline({settings:{...sample.settings,duration},legs},legs.map(arc))
  expect(story.phases.at(-1)!.end).toBe(duration)
  expect(story.arrivals).toHaveLength(n)
  for(const [i,a] of story.arrivals.entries()) {
    expect(a.end).toBeLessThanOrEqual(story.arrivals[i+1]?.start??duration)
    const phase=story.phases[i+1]!
    expect(story.at(phase.start+(a.start-phase.start)*.75).progress).toBeGreaterThan(.05)
  }
  const options=legs.map((l,index)=>({index,id:String(index),kind:'spot' as const}))
  const avg=(story.phases.at(-1)!.start-story.phases[0]!.end)/n
  const times=legs.map((_,i)=>avg*.7*(i+1))
  const chosen=spread(options,times,legs.map(()=>1),avg*.3)
  expect(chosen.length).toBeGreaterThanOrEqual(Math.min(n,Math.floor(n*avg/1.35)))
  chosen.slice(1).forEach((c,i)=>expect(times[c.index]!-times[chosen[i]!.index]!+avg*.3).toBeGreaterThanOrEqual(.69999))
})

it('keeps distinct automatic arrivals readable at every supported duration', () => {
  const stops = stickers.flatMap(({spots,label})=>spots[0] ? [{name:label,lat:spots[0].lat,lng:spots[0].lng}] : []).slice(0,40)
  for (const n of [20,30,40]) for (const duration of [15,30,60]) {
    const legs=stops.slice(0,n).map((to,index)=>({...sample.legs[0]!,id:String(index),from:stops[index-1]??place(0),to}))
    const routes=legs.map(arc)
    const trip={settings:{...sample.settings,duration},legs}
    const story=timeline(trip,routes)
    expect(story.phases.at(-1)!.end).toBe(duration)
    expect(story.arrivals).toEqual(timeline(trip,routes).arrivals)
    expect(story.arrivals.length).toBeGreaterThanOrEqual(Math.min(n,Math.floor((duration-6)/1.4)))
    if (duration===60) expect(story.arrivals.length).toBe(n)
    if (duration===15) expect(story.arrivals.length).toBeLessThan(n)
    for (const [index,a] of story.arrivals.entries()) {
      expect(a.end-a.start).toBeGreaterThanOrEqual(.69999)
      expect(a.end).toBeLessThanOrEqual(story.arrivals[index+1]?.start??duration)
    }
    for (const ph of story.phases.slice(1,-1)) {
      const travel=(ph.arrival??ph.end)-ph.start
      expect(travel).toBeGreaterThan(.11)
      const frames=Array.from({length:Math.ceil(travel*30)},(_,i)=>story.at(ph.start+i/30).progress)
      expect(frames.filter(f=>f>0&&f<1).length).toBeGreaterThanOrEqual(2)
    }
  }
})
