import { project, type Camera, type Point } from './timeline'
import { cardBounds, type Palette } from './captions'
import type { Leg } from '../types'

// Count a shared arrival/departure once. A disconnected leg adds a new
// starting stop. A half point only breaks ties for the trip's first stop.
export function visitPriorities(legs: Pick<Leg,'from'|'to'>[]) {
  const ranks = new Map<string,number>()
  let previous = ''
  for (const {from,to} of legs) {
    const start = from.lat+','+from.lng
    const end = to.lat+','+to.lng
    if (start!==previous) ranks.set(start,(ranks.get(start) ?? (previous ? 0 : .5))+1)
    ranks.set(end,(ranks.get(end) ?? 0)+1)
    previous=end
  }
  return ranks
}

export interface Box extends Point {w:number;h:number}
const intersects = (box: Box, other: Box) =>
  Math.abs(box.x-other.x)<box.w+other.w && Math.abs(box.y-other.y)<box.h+other.h

export function locateLabel(p: Point, w: number, h: number, occupied: Box[], route: Point[], gap=40) {
  const side = p.x < 540 ? -1 : 1
  const options = [[side,0],[-side,0],[0,-1],[0,1],[side,-1],[-side,1],[side,1],[-side,-1]] as const
  let fallback: Box | undefined
  let shifted: Box | undefined
  for (const [dx,dy] of options) {
    const target = p.x+dx*(w+gap)
    // A long name can slide along the top or bottom of its pin when a
    // nearby vehicle and sticker rule out the usual centered positions.
    const x = dy ? Math.max(26+w,Math.min(1054-w,target)) : target
    const y = dy ? p.y+dy*(h+gap) : Math.max(500+h,Math.min(p.y,1332-h))
    const box = {x,y,w,h}
    if (x-w<26 || x+w>1054 || y-h<500 || y+h>1332) continue
    if (occupied.some(o => intersects(box,o))) continue
    if (x!==target) { shifted ??= box; continue }
    if (!route.some(q => Math.abs(q.x-x)<w && Math.abs(q.y-y)<h)) return box
    fallback ??= box
  }
  return fallback ?? shifted
}

// Label anchors represent approximate group centers, not individual islands.
const sea = [
  {name:'Quần đảo Hoàng Sa',lng:112,lat:16.5},
  {name:'Quần đảo Trường Sa',lng:114.4,lat:9.4},
  {name:'Biển Đông',lng:113.7,lat:13},
]

export function seaLabels(camera: Camera) {
  if (camera.zoom > 8) return []
  const scale = 512*2**camera.zoom
  return sea.map(({name,lng,lat}) => {
    const p = project(lng,lat,camera.x)
    return {name,x:540+(p.x-camera.x)*scale,y:960+(p.y-camera.y)*scale}
  }).filter(p => p.x>=0 && p.x<=1080 && p.y>=0 && p.y<=1920)
}

// Prefer the same side of each anchor throughout a pan. Project onto the
// nearest free edge of a blocked row instead of hopping among offset slots.
export function locateSeaLabel(p: Point, w: number, occupied: Box[], card?: Box,
  {east=false,below=false,approach=0}={}) {
  const h=17
  const underCard = card && Math.abs(p.x-card.x)<=card.w && Math.abs(p.y-card.y)<=card.h
  const preferredX = Math.max(w+12,Math.min(1068-w,p.x+(east ? w-12 : 0)))
  let preferredY = p.y-28
  if (card && below) preferredY=Math.max(p.y+28,card.y+card.h+88)
  else if (card) preferredY=Math.min(preferredY,card.y-card.h-32)
  else if (approach && p.y<cardBounds.y+cardBounds.h) {
    preferredY+=approach*Math.min(0,cardBounds.y-cardBounds.h-32-preferredY)
  }
  preferredY=Math.max(h+10,Math.min(1910-h,preferredY))
  const rows = [preferredY,p.y+28,p.y-28]
  for (const o of occupied) rows.push(o.y-o.h-h-4,o.y+o.h+h+4)
  let best: Box | undefined
  let score=Infinity
  for (const y of rows) {
    if (y<h+10 || y>1910-h || Math.abs(y-preferredY)>245) continue
    const blockers=occupied.filter(o=>Math.abs(o.y-y)<h+o.h+2)
    const edges=blockers.flatMap(o=>[o.x+o.w+w+4,o.x-o.w-w-4])
    for (const x of [preferredX,...edges]) {
      if (x<w+12 || x>1068-w || blockers.some(o=>Math.abs(o.x-x)<o.w+w+2)) continue
      if (Math.abs(x-p.x)<w+5 && Math.abs(y-p.y)<h+6) continue
      if (underCard && Math.hypot(x-p.x,y-p.y)>260) continue
      const flip = (y-p.y)*(preferredY-p.y)<0
      const cost=Math.abs(y-preferredY)+Math.abs(x-preferredX)*.65+(flip ? 90 : 0)
      if (cost===0) return {x,y,w,h}
      if (cost<score) { best={x,y,w,h}; score=cost }
    }
  }
  return best
}

function leader(ctx:CanvasRenderingContext2D, p:Point, label:Box, occupied:Box[]) {
  const dx=p.x-label.x, dy=p.y-label.y
  ctx.save()
  // Leave gaps in the leader for intervening text, markers and the card.
  for (const o of occupied) {
    if (!intersects(o,{x:(label.x+p.x)/2,y:(label.y+p.y)/2,w:Math.abs(dx)/2+5,h:Math.abs(dy)/2+5})) continue
    ctx.beginPath()
    ctx.rect(0,0,1080,1920)
    ctx.rect(o.x-o.w,o.y-o.h,o.w*2,o.h*2)
    ctx.clip('evenodd')
  }
  ctx.beginPath()
  ctx.arc(p.x,p.y,4,0,Math.PI*2)
  ctx.fill()
  if (Math.abs(dy)>30 || Math.abs(dx)>1) {
    // Stop at the near edge instead of running through a sideways label.
    const t=1/Math.max(Math.abs(dx)/label.w,Math.abs(dy)/label.h)
    ctx.beginPath()
    ctx.moveTo(p.x,p.y)
    ctx.lineTo(label.x+dx*t,label.y+dy*t)
    ctx.stroke()
  }
  ctx.restore()
}

export function drawSea(ctx: CanvasRenderingContext2D, camera: Camera, occupied: Box[], c: Palette, card?: Box, approach=0) {
  ctx.save()
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  ctx.fillStyle = c.ink
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.7
  for (const p of seaLabels(camera)) {
    const water = p.name === 'Biển Đông'
    ctx.globalAlpha = water ? .6 : .88
    ctx.font = '700 '+(water ? 25 : 22)+'px Story, sans-serif'
    ctx.letterSpacing = water ? '3px' : '0px'
    const w = ctx.measureText(p.name).width/2+8
    if (water) {
      // The sea name is optional. Fade it out as the gap closes instead of
      // relocating it briefly into an unrelated part of the map.
      const clearance=Math.min(p.x-w,1080-p.x-w,p.y-18,1902-p.y,...occupied.map(o=>
        Math.max(Math.abs(o.x-p.x)-o.w-w,Math.abs(o.y-p.y)-o.h-18)))
      if (clearance>0) {
        ctx.globalAlpha*=Math.min(1,clearance/24)
        ctx.fillText(p.name,p.x,p.y)
      }
      continue
    }
    // Keep the northern group east of the Vietnamese coast. When an anchor
    // passes behind the card, dissolve between its edges without jumping.
    const east = p.name==='Quần đảo Hoàng Sa'
    const mix = card ? Math.max(0,Math.min(1,1+(p.y-card.y-card.h)/72)) : 0
    const above = mix<1 && locateSeaLabel(p,w,occupied,card,{east,approach})
    const below = mix>0 && locateSeaLabel(p,w,occupied,card,{east,below:true})
    for (const [box,alpha] of [[above,below ? 1-mix : 1],[below,above ? mix : 1]] as const) {
      if (!box || occupied.some(o=>intersects(o,box))) continue
      ctx.globalAlpha=.88*alpha
      leader(ctx,p,box,occupied)
      occupied.push(box)
      ctx.fillText(p.name,box.x,box.y)
    }
    occupied.push({...p,w:6,h:6})
  }
  ctx.restore()
}
