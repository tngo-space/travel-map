import { drawVehicle } from '../vehicles'
import { drawSticker } from '../stickers'
import { screenPoint, type Frame, type Point, type Timeline } from './timeline'
import { captions, font, footer, text, type Palette } from './captions'
import { drawSea, locateLabel, visitPriorities, type Box } from './labels'

type Context = CanvasRenderingContext2D
type Marker = Point & {name:string; priority:number}
const light = {paper:'#fff9ea', ink:'#103d3e', muted:'#47716e', outline:'#fffdf4'}
const dark = {paper:'#0b2033', ink:'#fff6dd', muted:'#acd3cf', outline:'#102237'}

function backdrop(ctx: Context, colors: Palette) {
  const shade = ctx.createLinearGradient(0,0,0,1920)
  for (const [position,alpha] of [[0,'00'],[.2,'74'],[.31,'00'],[.68,'00'],[.78,'44'],[1,'00']] as const)
    shade.addColorStop(position,colors.paper+alpha)
  ctx.fillStyle = shade
  ctx.fillRect(0,0,1080,1920)
}

function routeInk(ctx: Context, color: string) {
  const ink = ctx.createLinearGradient(0,0,0,1920)
  for (const [y,alpha] of [[0,'ff'],[145,'ff'],[260,'00'],[504,'00'],[604,'ff']] as const)
    ink.addColorStop(y/1920,color+alpha)
  return ink
}

function line(ctx: Context, pts: Point[], flight: boolean, color: string, casing: string) {
  ctx.beginPath()
  for (const p of pts) ctx.lineTo(p.x,p.y)
  ctx.setLineDash(flight ? [21,26] : [])
  ctx.strokeStyle = routeInk(ctx,casing)
  ctx.lineWidth = 21
  ctx.stroke()
  ctx.strokeStyle = routeInk(ctx,color)
  ctx.lineWidth = 13
  ctx.stroke()
  ctx.setLineDash([])
}

function dot(ctx: Context, p: Point, size: number, fill: string) {
  ctx.beginPath()
  ctx.arc(p.x,p.y,size,0,Math.PI*2)
  ctx.fillStyle = fill
  ctx.fill()
}

function pins(ctx: Context, candidates: Marker[], colors: Palette, accent: string, route: Point[], frame:Frame, vehicle?: Point) {
  const marks: Marker[] = []
  for (const p of candidates.sort((a,b)=>b.priority-a.priority)) {
    if (marks.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<59)) continue
    marks.push(p)
  }
  const occupied: Box[] = marks.map(p => ({...p,w:36,h:36}))
  if (frame.sticker) occupied.push({...frame.sticker.center,w:186,h:186})
  if (vehicle) occupied.push({...vehicle,w:74,h:74})
  for (const p of marks) {
    dot(ctx,p,27,colors.ink)
    dot(ctx,p,21,colors.outline)
    dot(ctx,p,13,accent)
  }
  for (const p of marks) {
    const size = p.priority ? 44 : 37
    ctx.font = font(size)
    const w = Math.min(345,ctx.measureText(p.name).width)/2+23
    const h = size*.5+15
    const nearVehicle = vehicle && Math.hypot(vehicle.x-p.x,vehicle.y-p.y)<80
    const box = locateLabel(p,w,h,occupied,route,nearVehicle ? 82 : 40)
    if (!box) continue
    occupied.push(box)
    text(ctx,p.name,box.x,box.y,size,colors.ink,345,colors.outline)
  }
  return occupied
}

function geography(ctx: Context, story: Timeline, frame: Frame, colors: Palette) {
  const { paths, project:{legs,settings} } = story
  const { phase, progress, camera, vehicle } = frame
  const screen = (p: Point) => screenPoint(p,camera)
  const marks = new Map<string,Marker>()
  const route: Point[] = []
  const accent = settings.routeColor
  const current = phase.kind === 'leg'
  const visits = current ? undefined : visitPriorities(legs)
  paths.forEach(({points},i) => {
    if (current && i > phase.index) return
    const leg = legs[i]!
    const active = i === phase.index
    const plane = leg.mode === 'plane'
    const coords = points.map(screen)
    if (active || !current) for (const p of coords) route.push(p)
    if (active && vehicle) {
      ctx.globalAlpha = .27
      line(ctx,coords,plane,colors.ink,colors.outline)
      ctx.globalAlpha = 1
      line(ctx,[...coords.slice(0,vehicle.i),screen(vehicle)],plane,accent,colors.outline)
    } else {
      ctx.globalAlpha = current ? (paths.length>10 ? .4 : .68) : 1
      line(ctx,coords,plane,accent,colors.outline)
      ctx.globalAlpha = 1
    }
    for (const [place,p] of [[leg.from,coords[0]!],[leg.to,coords.at(-1)!]] as const) {
      if (p.x < 20 || p.x > 1060 || p.y < 490 || p.y > 1333) continue
      const key = place.lat+','+place.lng
      const priority = active ? (place===leg.to ? 3 : 2) : visits?.get(key) ?? 0
      marks.set(key,{...p,name:place.name,priority})
    }
  })
  const pos = vehicle && screen(vehicle)
  if (frame.sticker) {
    const {index,pin} = frame.sticker
    const {to} = legs[index]!
    marks.set(to.lat+','+to.lng,{...pin,name:to.name,priority:4})
  }
  const arrived = frame.sticker?.index===phase.index ? frame.sticker.age : 0
  const occupied = pins(ctx,[...marks.values()].reverse(),colors,accent,route,frame,arrived>.12 ? undefined : pos)
  if (vehicle && pos && arrived<.12) {
    const path = paths[phase.index]!
    const a = path.sample(progress-.012), b = path.sample(progress+.012)
    const mode = legs[phase.index]!.mode
    ctx.globalAlpha = 1-arrived/.12
    drawVehicle(ctx,mode,pos.x,pos.y,Math.atan2(b.y-a.y,b.x-a.x),mode==='plane'?126:144,accent)
    ctx.globalAlpha = 1
  }
  return occupied
}

function paintScene(ctx: Context, story: Timeline, frame: Frame) {
  const colors = story.project.settings.theme === 'dark' ? dark : light
  ctx.save()
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  backdrop(ctx,colors)
  const occupied = geography(ctx,story,frame,colors)
  const layout = footer(ctx,story,frame)
  occupied.push({x:540,y:390,w:490,h:130},...layout.boxes)
  captions(ctx,story,frame,colors,layout)
  ctx.restore()
  return {occupied,card:layout.card,colors}
}

const scratch = new WeakMap<Context,Context>()

function dissolve(ctx: Context, story: Timeline, frame: Frame) {
  const fade = frame.transition
  if (!fade) return paintScene(ctx,story,frame)
  // Dissolve complete compositions so shared content (e.g. card backgrounds
  // and pins) stays opaque instead of showing the map through the middle.
  let outgoing = scratch.get(ctx)
  if (!outgoing) {
    const canvas = document.createElement('canvas')
    canvas.width = ctx.canvas.width
    canvas.height = ctx.canvas.height
    outgoing = canvas.getContext('2d',{alpha:false})!
    scratch.set(ctx,outgoing)
  }
  outgoing.drawImage(ctx.canvas,0,0)
  const previous = paintScene(outgoing,story,fade.from)
  const current = paintScene(ctx,story,frame)
  ctx.save()
  ctx.globalAlpha = 1-fade.mix
  ctx.drawImage(outgoing.canvas,0,0)
  ctx.restore()
  current.occupied.push(...previous.occupied)
  return current
}

export function paintStory(ctx: Context, story: Timeline, frame: Frame) {
  // A single set of labels avoids ghosting and respects both scenes' text.
  const {occupied,card,colors} = dissolve(ctx,story,frame)
  drawSea(ctx,frame.camera,occupied,colors,card,frame.cardApproach)
  // The arrival belongs to the place, even during a leg-to-leg dissolve.
  const pop = frame.sticker
  if (!pop || pop.scale<=0) return
  ctx.save()
  ctx.translate(pop.center.x,pop.center.y)
  ctx.rotate(pop.rotation)
  drawSticker(ctx,pop.id,0,0,280*pop.scale,pop.age)
  ctx.restore()
}
