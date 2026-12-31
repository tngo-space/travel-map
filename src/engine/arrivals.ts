import type { StickerId } from '../stickers'
import type { Point } from './timeline'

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
export function choosePlacement(track: Point[], route: Point[], vehicles: (Point | undefined)[] = []): Placement {
  const origin = track[0]!
  let best = {origin,dx:0,dy:-277}, cost = Infinity
  for (const dx of [0,-148,148,-277,277]) for (const dy of [-277,277,0,-148,148]) {
    if (Math.max(Math.abs(dx),Math.abs(dy)) < 277) continue
    const placement = {origin,dx,dy}
    let score = 0
    for (const [i,pin] of track.entries()) {
      const c = stickerCenter(pin,placement)
      // The sticker can still be up while the next vehicle is travelling.
      const vehicle = vehicles[i]
      if (vehicle) score += Math.max(0,222-Math.hypot(c.x-vehicle.x,c.y-vehicle.y))*2000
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
