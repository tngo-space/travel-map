import { search } from '../data/places'
import { expect, it } from 'vitest'
import { stickerFor, stickerPose, stickerCenter, choosePlacement } from './arrivals'
import { arc, timeline } from './timeline'
import type { Leg, Place, TripProject } from '../types'

const cases = [
  [35.68,139.69,'sakura'], [35.5011,138.7653,'fuji'], [35.01,135.77,'torii'],
  [34.6845,135.8048,'deer'], [34.69,135.50,'swordfish'], [37.57,126.98,'esports'],
  [21.8516,104.0896,'paraglider'], [31.1463,121.6563,'themepark'],
] as const

it.each(cases)('matches coordinates %f,%f regardless of name', (lat,lng,id) => {
  expect(stickerFor({lat:lat+.001,lng})).toBe(id)
})
it.each([[35.7216,139.9321],[35.46,138.8328],[31.23,121.47],[31.1427,121.8041]])(
  'excludes the nearby stop at %f,%f', (lat,lng) => expect(stickerFor({lat,lng})).toBeUndefined(),
)
it('uses a geodesic radius in km, including east-west distances at latitude', () => {
  expect(stickerFor({lat:35.68,lng:139.82})).toBe('sakura')
  expect(stickerFor({lat:35.68,lng:139.83})).toBeUndefined()
})
it('springs past full size, settles, and shrinks at the end', () => {
  expect(stickerPose(0,1.2).scale).toBe(0)
  expect(stickerPose(.17,1.2).scale).toBeGreaterThan(1.04)
  expect(stickerPose(.53,1.2).scale).toBeCloseTo(1,1)
  expect(stickerPose(1.15,1.2).scale).toBeLessThan(.5)
  expect(stickerPose(1.2,1.2).scale).toBe(0)
})
it('reserves room for the rotated sticker at the edges and clear of the anchor pin', () => {
  for (const x of [20,180,540,870,1055]) for (const y of [510,650,945,1230,1320]) {
    const center = stickerCenter({x,y},choosePlacement([{x,y}],[]))
    expect(center.x).toBeGreaterThanOrEqual(190)
    expect(center.x).toBeLessThanOrEqual(890)
    expect(center.y).toBeGreaterThanOrEqual(700)
    expect(center.y).toBeLessThanOrEqual(1150)
    expect(Math.max(Math.abs(center.x-x),Math.abs(center.y-y))).toBeGreaterThan(225)
  }
})
it('does not jump to the other side when the anchor moves across the frame', () => {
  const track = Array.from({length:31},(_,i)=>({x:280+i*18,y:945-i*6}))
  const place = choosePlacement(track,[])
  for(const [i,p] of track.entries()) {
    const c = stickerCenter(p,place)
    const prev = stickerCenter(track[Math.max(0,i-1)]!,place)
    expect(Math.hypot(c.x-prev.x,c.y-prev.y)).toBeLessThan(20)
    expect(Math.max(Math.abs(c.x-p.x),Math.abs(c.y-p.y))).toBeGreaterThan(202)
  }
})

const mk = (lat:number,lng:number):Place => ({lat,lng,name:'Unrelated name'})
const tokyo=mk(35.68,139.69), elsewhere=mk(16,107)
function trip(places:Place[],duration:number) {
  const settings:TripProject['settings']={duration,theme:'light',title:'',subtitle:'',routeColor:'#ff4411',showDates:true,showKm:true}
  const legs = places.map((to,i):Leg=>({from:places[i-1]??elsewhere,to,mode:'plane',id:String(i),startDate:'2026-10-10',endDate:'2026-10-10'}))
  return timeline({legs,settings},legs.map(arc))
}
const stops = cases.map(([lat,lng])=>mk(lat,lng))
it.each([30,60])('keeps eight first arrivals readable and exclusive in a dense %i-second story', duration => {
  const [sakura,fuji,torii,deer,swordfish,esports,paraglider,themepark] = stops
  const places = [
    sakura,elsewhere,fuji,elsewhere,deer,torii,swordfish,sakura,elsewhere,sakura,
    elsewhere,esports,elsewhere,paraglider,elsewhere,elsewhere,themepark,elsewhere,elsewhere,elsewhere,
  ].map(place=>place!)
  const t = trip(places,duration)
  expect(t.phases.at(-1)!.end).toBe(duration)
  expect(t.arrivals.map(a=>[a.index+1,a.id])).toEqual([
    [1,'sakura'],[3,'fuji'],[5,'deer'],[6,'torii'],[7,'swordfish'],
    [12,'esports'],[14,'paraglider'],[17,'themepark'],
  ])
  for (const leg of [8,10]) expect(t.phases[leg]!.arrival).toBeUndefined()
  for(const [i,event] of t.arrivals.entries()) {
    expect(t.at(event.start-.001).progress).toBeGreaterThan(.99)
    expect(t.at(event.start+.001).progress).toBe(1)
    const peak = t.at(event.start+.17)
    expect(peak.sticker?.id).toBe(event.id)
    expect(peak.sticker?.index).toBe(event.index)
    expect(t.at(event.start+.17)).toEqual(peak)
    expect(event.end).toBeLessThanOrEqual(t.arrivals[i+1]?.start??duration)
    const readable = Array.from({length:duration*30},(_,j)=>t.at(j/30).sticker)
      .filter(s=>s?.index===event.index && s.scale>=.8)
    expect(readable.length).toBeGreaterThanOrEqual(duration===30?27:39)
  }
})
it('returns the entire repeat-visit budget to normally weighted legs', () => {
  const t = trip([tokyo,elsewhere,tokyo,elsewhere,tokyo],30)
  expect(t.arrivals.map(a=>a.index)).toEqual([0])
  const first=t.phases[1]!
  const dwell=first.end-first.arrival!
  // Equal-distance legs get equal travel time. Only the first adds a hold.
  for (const p of t.phases.slice(1,-1)) {
    expect((p.arrival??p.end)-p.start).toBeCloseTo((24-dwell)/5)
  }
  expect(t.at(0).sticker).toBeUndefined()
  expect(t.at(30).sticker).toBeUndefined()
})
it('matches repeats by sticker region and resets for each trip', () => {
  const nearby={...mk(35.69,139.7),name:'Different spelling'}
  expect(trip([elsewhere,nearby,tokyo],30).arrivals.map(a=>a.index)).toEqual([1])
  expect(trip([tokyo,nearby],30).arrivals.map(a=>a.index)).toEqual([0])
})
it('compresses very short stories without overlapping sticker windows', () => {
  const t=trip(Array.from({length:60},(_,i)=>stops[i%stops.length]!),15)
  expect(t.arrivals).toHaveLength(8)
  for (const [i,a] of t.arrivals.entries()) {
    expect(a.end).toBeLessThanOrEqual(t.arrivals[i+1]?.start??15)
    expect(a.start).toBeLessThan(a.end)
  }
})
it('keeps a travel interval on quick returns and eases the largest zoom jumps', () => {
  const town=mk(35,130), neighbor=mk(35,130.2)
  const itinerary=Array.from({length:20},(_,i)=>[town,neighbor,town,elsewhere][i%4]!)
  const t=trip(itinerary,30)
  const p=t.phases[3]!
  expect(t.at(p.start+.36*(p.end-p.start)).progress).toBeGreaterThan(.025)
  const zooms=Array.from({length:900},(_,i)=>t.at(i/30).camera.zoom)
  const speed=zooms.slice(1).map((z,i)=>Math.abs(z-zooms[i]!)*30)
  expect(Math.max(...speed)).toBeLessThan(9)
})

it('shows the camera once across city and airport arrivals in Hồ Chí Minh City', () => {
  const city = search('TP. Hồ Chí Minh', true)[0]!
  const airport = mk(10.8188,106.6520)
  expect(stickerFor(city)).toBe('camera')
  expect(stickerFor(airport)).toBe('camera')
  for (const [first,second] of [[city,airport],[airport,city]] as const) {
    const story = trip([first,elsewhere,second],30)
    expect(story.arrivals.map(a=>[a.id,a.index])).toEqual([['camera',0]])
  }
})

it('limits the camera to 25 km, excluding Vũng Tàu and Biên Hòa', () => {
  expect(stickerFor(mk(11.000,106.700))).toBe('camera')
  expect(stickerFor(mk(11.002,106.700))).toBeUndefined()
  expect(stickerFor(mk(10.346,107.084))).toBeUndefined()
  expect(stickerFor(mk(10.957,106.843))).toBeUndefined()
})
