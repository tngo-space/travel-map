import type { StickerId } from '../stickers'
import type { Place } from '../types'
import type { Point } from './timeline'

// Coordinates are in degrees, radius in kilometres. The order never depends
// on spelling, translation, or the geocoder's choice of administrative area.
const rules: readonly [StickerId, number, number, number][] = [
  ['sakura', 35.68, 139.69, 12],
  ['fuji', 35.5011, 138.7653, 4],
  ['torii', 35.01, 135.77, 10],
  ['deer', 34.6845, 135.8048, 8],
  ['swordfish', 34.69, 135.50, 12],
  ['esports', 37.57, 126.98, 20],
  ['paraglider', 21.8516, 104.0896, 15],
  ['themepark', 31.1463, 121.6563, 4],
  ['camera', 10.776, 106.700, 25],
]

export function stickerFor({lat,lng}: Pick<Place,'lat'|'lng'>) {
  const rad = Math.PI/180
  return rules.find(([,y,x,km]) => {
    const h = Math.sin((lat-y)*rad/2)**2 +
      Math.cos(lat*rad)*Math.cos(y*rad)*Math.sin((lng-x)*rad/2)**2
    return h <= Math.sin(km/(2*6371.0088))**2
  })?.[0]
}

export interface Arrival {
  id: StickerId
  index: number
  start: number
  end: number
  pin: Point
}

export function stickerPose(age: number, duration: number) {
  const t = age*Math.max(1,.64/duration)
  const left = (duration-age)*Math.max(1,.64/duration)
  const out = Math.max(0,Math.min(1,left/.15))
  const shrink = out*out*(3-2*out)
  const rise = 1-Math.exp(-12*t)*Math.cos(16*t)
  const scale = rise*shrink*(1+.013*Math.sin(9*t))
  const rotation = -.2*Math.exp(-8*t)*Math.cos(15*t)+.035*Math.sin(5*t)+.1*(1-shrink)
  return {age,scale,rotation}
}

// Leave margin for the spring peak, rotation, die-cut edge and drop shadow.
// Keep the side chosen at arrival, even as the camera moves into the next leg.
interface Placement { origin: Point; dx: number; dy: number }
export function stickerCenter(pin: Point, {origin,dx,dy}: Placement): Point {
  return {
    x: Math.max(190,Math.min(890,origin.x+dx+(pin.x-origin.x)*.68)),
    y: Math.max(700,Math.min(1150,origin.y+dy+(pin.y-origin.y)*.68)),
  }
}

// Score an entire camera move once. Choosing a free side independently in
// every frame would flip the artwork as the pin crossed the screen center.
export function choosePlacement(track: Point[], route: Point[]): Placement {
  const origin = track[0]!
  let best = {origin,dx:0,dy:-277}, cost = Infinity
  for (const dx of [0,-148,148,-277,277]) for (const dy of [-277,277,0,-148,148]) {
    if (Math.max(Math.abs(dx),Math.abs(dy)) < 277) continue
    const placement = {origin,dx,dy}
    let score = 0
    for (const pin of track) {
      const c = stickerCenter(pin,placement)
      const x = Math.abs(c.x-pin.x), y = Math.abs(c.y-pin.y)
      score += Math.abs(Math.hypot(x,y)-277)+Math.max(0,224-Math.max(x,y))*1000
    }
    const c = stickerCenter(origin,placement)
    if (route.some(p=>Math.abs(c.x-p.x)<175 && Math.abs(c.y-p.y)<175)) score+=2000
    if (score<cost) {best=placement;cost=score}
  }
  return best
}

export type StickerFrame = ReturnType<typeof stickerPose> & Pick<Arrival,'id'|'index'> & {
  center: Point
  pin: Point
}
