import type { Leg, LegRoute, TripProject } from '../types'
import { choosePlacement, stickerCenter, stickerPose, type Arrival, type StickerFrame } from './arrivals'

import { candidates, spread } from './matching'

export interface Point { x: number; y: number }
export interface Camera extends Point { zoom: number }
interface Phase { kind: 'intro' | 'leg' | 'outro'; start: number; end: number; index: number; arrival?: number }
export type Timeline = ReturnType<typeof timeline>
export interface Frame {
  phase: Phase
  camera: Camera
  progress: number
  vehicle?: Point & {i:number}
  transition?: {from: Frame; mix: number}
  cardApproach?: number
  sticker?: StickerFrame
}
const rad = Math.PI / 180
const clamp = (n: number) => Math.max(0, Math.min(1, n))
const smooth = (t: number) => clamp(t) ** 2 * (3 - 2 * clamp(t))
const mix = (a: number, b: number, f: number) => f === 1 ? b : a + (b-a)*f

// A short acceleration ramp at each end leaves a longer constant-speed
// section than smoothstep, reducing peak zoom speed on packed itineraries.
function cruise(time: number) {
  const t = clamp(time), ramp = .16
  if (t < ramp) return t*t/(2*ramp*(1-ramp))
  if (t > 1-ramp) return 1-(1-t)**2/(2*ramp*(1-ramp))
  return (t-ramp/2)/(1-ramp)
}

export function arc({from, to}: Leg): LegRoute {
  const dx = to.lng-from.lng - 360*Math.round((to.lng-from.lng)/360)
  const dy = to.lat-from.lat
  const h = Math.sin(dy*rad/2)**2 + Math.cos(from.lat*rad)*Math.cos(to.lat*rad)*Math.sin(dx*rad/2)**2
  const coordinates: LegRoute['coordinates'] = []
  for (let i = 0; i <= 64; i++) {
    const f = i/64
    coordinates.push([from.lng+f*dx, Math.min(90, from.lat+f*dy+Math.abs(dx)*.32*f*(1-f))])
  }
  return { coordinates, distanceKm: 12742*Math.asin(Math.sqrt(clamp(h))), approximate: true }
}

// Normalized Web Mercator. Keep x unbounded across the dateline, even between legs.
export function project(lng: number, lat: number, near?: number): Point {
  const x = lng/360 + .5
  return {
    x: near === undefined ? x : x + Math.round(near - x),
    y: clamp(.5 - Math.asinh(Math.tan(lat*rad))/(2*Math.PI)),
  }
}

function fit(points: Point[], moving = false): Camera {
  if (!points.length) return { ...project(106, 16), zoom: 4.75 }
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity
  for (const {x,y} of points) {
    left = Math.min(left, x)
    top = Math.min(top, y)
    right = Math.max(right, x)
    bottom = Math.max(bottom, y)
  }
  const scale = Math.min((moving ? 690 : 740)/(right-left), (moving ? 540 : 635)/(bottom-top))
  return { x: (left+right)/2, y: (top+bottom)/2, zoom: Math.max(-1, Math.min(11.3, Math.log2(scale/512))) }
}

function makePath(route: LegRoute, near?: number) {
  const points: Point[] = []
  const lengths = [0]
  for (const [lng, lat] of route.coordinates) {
    const prev = points.at(-1)
    const p = project(lng, lat, prev?.x ?? near)
    if (prev) lengths.push(lengths.at(-1)! + Math.hypot(p.x-prev.x, p.y-prev.y))
    points.push(p)
  }
  const sample = (t: number) => {
    const target = clamp(t)*lengths.at(-1)!
    let i = 1
    while (i < lengths.length-1 && lengths[i]! < target) i++
    const a = points[i-1]!, b = points[i]!
    const f = (target-lengths[i-1]!)/(lengths[i]!-lengths[i-1]! || 1)
    return { x: mix(a.x,b.x,f), y: mix(a.y,b.y,f), i }
  }
  return { points, sample, camera: fit(points,true), distance: route.distanceKm }
}

export function screenPoint(p: Point, camera: Camera) {
  const scale = 512*2**camera.zoom
  return {x:540+(p.x-camera.x)*scale,y:960+(p.y-camera.y)*scale}
}

function schedule(project: TripProject, paths: ReturnType<typeof makePath>[], overview: Camera) {
  const {legs,settings:{duration}} = project
  const intro = paths.length ? Math.min(2.5, duration*.15) : duration*.5
  const outro = duration - Math.min(3.5, duration*.2)
  const phases: Phase[] = [{ kind: 'intro', start: 0, end: intro, index: -1 }]
  const options = candidates(legs)
  const count = options.length
  const average = (outro-intro)/Math.max(1,paths.length)
  const dense = average < 3
  const visible = 1.16+.52*clamp((duration-30)/30)
  // The remaining half-second of the pop can continue into the next leg.
  // Keep a motion budget even if every stop is a match.
  const dwell = count ? Math.min(dense ? visible-.5 : visible,average*.56,(outro-intro)*.32/count) : 0
  const weights = paths.map((p,i) => {
    const levels = Math.abs(p.camera.zoom-(paths[i-1]?.camera ?? overview).zoom)
    return dense ? 1+.26*levels+.06*Math.log1p(p.distance) : Math.pow(Math.max(1,p.distance),.32)
  })
  const sum = weights.reduce((a,b) => a+b, 0)
  // A floor keeps even the shortest hop visible between zooms. Compute
  // arrivals conservatively, then put skipped holds back into travel.
  const floor = dense ? .45*clamp((1.1-average)/.5) : Math.min(.55,2/average)
  const share = weights.map(w=>floor/paths.length+(1-floor)*w/sum)
  let elapsed = 0
  const earliest = share.map(f=>elapsed+=f*(outro-intro-count*dwell))
  const chosen = spread(options,earliest,paths.map(p=>p.distance),dwell)
  const ids = new Map(chosen.map(c=>[c.index,c.id]))
  const budget = outro-intro-chosen.length*dwell
  const arrivals: Arrival[] = []
  share.forEach((fraction,index) => {
    const id = ids.get(index)
    const start = phases.at(-1)!.end
    const end = index === weights.length-1 ? outro : start+budget*fraction+(id ? dwell : 0)
    const arrival = id ? end-dwell : undefined
    phases.push({kind:'leg', start, end, index, arrival})
    if (!id || arrival===undefined) return
    const path = paths[index]!
    const pin = path.points.at(-1)!
    const last = arrivals.at(-1)
    if (last) last.end = Math.min(last.end,arrival)
    arrivals.push({id,index,start:arrival,end:Math.min(duration,arrival+visible),pin})
  })
  phases.push({ kind: 'outro', start: phases.at(-1)!.end, end: duration, index: paths.length })
  return {phases,arrivals,dense}
}

// Interpolate centers in screen space so a long flight into a small town
// does not sweep through thousands of pixels in the final part of the zoom.
function blend(a: Camera, b: Camera, t: number): Camera {
  if (t === 0) return a
  if (t === 1) return b
  const zoom = mix(a.zoom,b.zoom,t)
  const f = a.zoom === b.zoom ? t : (2**(zoom-a.zoom)-1)/(2**(b.zoom-a.zoom)-1) * 2**(b.zoom-zoom)
  return { x: mix(a.x,b.x,f), y: mix(a.y,b.y,f), zoom }
}

function coveredDays(legs: Leg[]) {
  const days = (iso: string) => Date.parse(iso)/86400000
  const ranges = legs.map(l => ({start:days(l.startDate),end:days(l.endDate)}))
    .filter(r => Number.isFinite(r.start+r.end)).sort((a,b) => a.start-b.start)
  let last = -Infinity, count = 0
  for (const {start,end} of ranges) {
    count += Math.max(0,end-Math.max(start,last+1)+1)
    last = Math.max(last,end)
  }
  return count
}

export function timeline(project: TripProject, routes: LegRoute[]) {
  const {legs, settings} = project
  let near: number | undefined
  const paths = routes.map(r => {
    const path = makePath(r, near)
    near = path.points.at(-1)!.x
    return path
  })
  const overview = fit(paths.flatMap(p => p.points))
  // On rapid tours, avoid diving into a tiny neighbourhood only to pull
  // straight back out. Keep both endpoints in view at the wider scale.
  const seconds = settings.duration/paths.length
  if (seconds < 1.4) {
    const step = 1.6+3.2*seconds
    for (let i=1;i<paths.length;i++) paths[i]!.camera.zoom=Math.min(paths[i]!.camera.zoom,paths[i-1]!.camera.zoom+step)
    for (let i=paths.length-2;i>=0;i--) paths[i]!.camera.zoom=Math.min(paths[i]!.camera.zoom,paths[i+1]!.camera.zoom+step)
  }
  const {phases,arrivals,dense} = schedule(project,paths,overview)
  const totals = {
    places: new Set(legs.flatMap(l => [l.from,l.to]).map(p => p.lat+','+p.lng)).size,
    km: routes.reduce((sum,r) => sum+r.distanceKm,0),
    days: coveredDays(legs),
  }
  function scene(phase: Phase, elapsed: number): Frame {
    const path = paths[phase.index]
    const previous = paths[phase.index-1]?.camera ?? overview
    const destination = path?.camera ?? overview
    const span = (phase.arrival ?? phase.end)-phase.start
    const hold = Math.min(.18,span*(dense ? .055 : .1))
    const levels = Math.abs(destination.zoom-previous.zoom)
    // With rapid changes of scale, ease through the start of the journey
    // instead of attempting a complete zoom in a fraction of a second.
    const zoomIn = destination.zoom > previous.zoom
    const fraction = dense ? Math.min(.32+.23*levels,zoomIn ? .87 : .78) : .5
    const move = Math.min(span*fraction-hold,.9+.33*levels)
    const cameraMix = (dense ? cruise : smooth)((elapsed-hold)/move)
    if (!path) return { phase, progress: 1, camera: blend(previous,overview,cameraMix) }
    const departure = Math.min(span*(span<.5 ? .28 : 1),Math.max(span*.1,hold+move*(dense ? (zoomIn ? .48 : .70) : .93)))
    const travel = phase.arrival===undefined ? span*.9 : span
    const progress = smooth((elapsed-departure)/(travel-departure))
    const vehicle = path.sample(progress)
    const target = blend(path.camera, { ...vehicle, zoom: path.camera.zoom+.35 }, .48*Math.sin(Math.PI*progress))
    return { phase, progress, camera: blend(previous,target,cameraMix), vehicle }
  }
  function sceneAt(time: number) {
    const phase = phases.find(p => time < p.end) ?? phases.at(-1)!
    return scene(phase,Math.max(0,time-phase.start))
  }
  const events = arrivals.map(event=>{
    const {start,end,pin,index} = event
    // A little room is recovered during the final shrink.
    const samples = Array.from({length:25},(_,i)=>sceneAt(mix(start,end,i/24*.94)))
    const track = samples.map(frame=>screenPoint(pin,frame.camera))
    const vehicles = samples.map(({vehicle,camera})=>vehicle && screenPoint(vehicle,camera))
    const path = paths[index]!
    const placement = choosePlacement(track,path.points.map(p=>screenPoint(p,path.camera)),vehicles)
    return {...event,placement}
  })
  function at(time: number): Frame {
    const frame = sceneAt(time)
    const {phase} = frame
    const elapsed = Math.max(0,time-phase.start)
    // Let maritime labels clear the first card before it starts dissolving in.
    if (phase.kind==='intro' && paths.length) frame.cardApproach=smooth(1-(phase.end-time)/.3)
    const event = events.find(a => time>=a.start && time<a.end)
    if (event) {
      const pin = screenPoint(event.pin,frame.camera)
      frame.sticker = {
        id:event.id, index:event.index, pin, center:stickerCenter(pin,event.placement),
        ...stickerPose(time-event.start,event.end-event.start),
      }
    }
    const fade = Math.min(.36,((phase.arrival ?? phase.end)-phase.start)*.32)
    const previous = phases[phase.index]
    if (previous && elapsed < fade) {
      const from = scene(previous,previous.end-previous.start)
      // Reproject both overlays with the same moving camera throughout the dissolve.
      frame.transition = {from:{...from,camera:frame.camera,sticker:frame.sticker},mix:smooth(elapsed/fade)}
    }
    return frame
  }
  return { project, paths, phases, arrivals, totals, at }
}
