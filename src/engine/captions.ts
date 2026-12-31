import type { Frame, Timeline } from './timeline'
import type { Box } from './labels'

type Context = CanvasRenderingContext2D
export interface Palette {paper:string;ink:string;muted:string;outline:string}
export const font = (size:number) => '700 '+size+'px Story, sans-serif'
const modes = {plane:'Máy bay',car:'Ô tô',motorbike:'Xe máy',train:'Tàu hỏa',boat:'Tàu thủy'}
const number = new Intl.NumberFormat('vi-VN',{maximumFractionDigits:0})
const date = (iso:string) => iso.split('-').reverse().join('.')
const range = (a:string,b:string) => a===b ? date(a) : date(a)+'  –  '+date(b)

export function text(ctx: Context, value: string, x: number, y: number, size: number,
  color: string, limit = 910, outline?: string) {
  ctx.font = font(size)
  const width = ctx.measureText(value).width
  if (width > limit) ctx.font = font(Math.max(size*.63,size*limit/width))
  if (ctx.measureText(value).width > limit) {
    let length = Math.floor(value.length*limit/ctx.measureText(value).width)
    while (length > 0 && ctx.measureText(value.slice(0,length)+'…').width > limit) length--
    value = value.slice(0,length).trimEnd()+'…'
  }
  if (outline) {
    ctx.lineWidth = 13
    ctx.strokeStyle = outline
    ctx.strokeText(value,x,y+2)
  }
  ctx.fillStyle = color
  ctx.fillText(value,x,y+2)
}

export const cardBounds = {x:540,y:1434.5,w:468,h:83.5}

export function footerLayout(kind: Frame['phase']['kind'], intro: string, measure: (s:string,size:number)=>number) {
  const card = kind==='intro' ? undefined : cardBounds
  const lines = [{value:'© OpenStreetMap · Protomaps',y:1557,size:22}]
  if (!card && intro) lines.unshift({value:intro,y:1454,size:40})
  // text() applies a 2px baseline correction and a 13px outline.
  const boxes: Box[] = lines.map(({value,y,size})=>({
    x:540, y:y+2, w:Math.min(900,measure(value,size))/2+10, h:size*.6+9,
  }))
  if (card) boxes.push(card)
  return {lines,boxes,card}
}

export function footer(ctx: Context, {project:{legs,settings}}: Timeline, {phase}: Frame) {
  let intro = ''
  if (phase.kind==='intro' && legs.length) {
    const dates = legs.flatMap(l => [l.startDate,l.endDate]).sort()
    intro = settings.showDates ? range(dates[0]!,dates.at(-1)!) : legs.length+' chặng đường'
  }
  return footerLayout(phase.kind,intro,(value,size)=>{
    ctx.font=font(size)
    return ctx.measureText(value).width
  })
}

function card(ctx: Context, c: Palette) {
  const {x,y,w,h} = cardBounds
  ctx.save()
  ctx.shadowColor = '#00182026'
  ctx.shadowBlur = 32
  ctx.shadowOffsetY = 13
  ctx.fillStyle = c.paper
  ctx.beginPath()
  ctx.roundRect(x-w,y-h,2*w,2*h,44)
  ctx.fill()
  ctx.restore()
  ctx.strokeStyle = c.ink+'2a'
  ctx.lineWidth = 2
  ctx.stroke()
}

export function cardLines(name: string, measure: (s:string)=>number) {
  if (measure(name)<=385) return [name]
  const words = name.trim().split(/\s+/)
  let lines = [name], best = Infinity
  for (let i=1;i<words.length;i++) {
    const a = words.slice(0,i).join(' '), b = words.slice(i).join(' ')
    const width = Math.max(measure(a),measure(b))
    if (width<best) { best=width; lines=[a,b] }
  }
  return lines
}

function cardName(ctx: Context, name: string, x:number, y:number, color:string) {
  ctx.font = font(36)
  const lines = cardLines(name,s=>ctx.measureText(s).width)
  if (lines.length===1) return text(ctx,name,x,y,54,color,385)
  lines.forEach((line,i)=>text(ctx,line,x,y-21+i*42,37,color,385))
}

function legCard(ctx: Context, story: Timeline, {phase,progress}: Frame, c: Palette) {
  const {legs,settings} = story.project
  const index = phase.index
  const leg = legs[index]!
  const detail = [
    settings.showDates && range(leg.startDate,leg.endDate),
    settings.showKm && number.format(story.paths[index]!.distance)+' km',
  ].filter(Boolean).join('    ·    ')
  ctx.letterSpacing = '5px'
  text(ctx,'CHẶNG '+String(index+1).padStart(2,'0')+' / '+String(legs.length).padStart(2,'0'),540,314,32,c.muted)
  ctx.letterSpacing = '0px'
  text(ctx,modes[leg.mode],540,402,70,c.ink)
  const start = 278, width = 524
  ctx.lineWidth = 10
  for (const [p,color] of [[1,c.ink+'22'],[(index+progress)/legs.length,settings.routeColor]] as const) {
    ctx.strokeStyle = color
    ctx.beginPath()
    ctx.moveTo(start,473)
    ctx.lineTo(start+width*p,473)
    ctx.stroke()
  }
  card(ctx,c)
  const y = detail ? 1406 : 1435
  cardName(ctx,leg.from.name,295,y,c.ink)
  cardName(ctx,leg.to.name,785,y,c.ink)
  ctx.lineWidth = 7
  ctx.strokeStyle = settings.routeColor
  ctx.beginPath()
  ctx.moveTo(508,y)
  ctx.lineTo(572,y)
  ctx.moveTo(552,y-19)
  ctx.lineTo(572,y)
  ctx.lineTo(552,y+19)
  ctx.stroke()
  if (detail) text(ctx,detail,540,1477,33,c.muted)
}

function summary(ctx: Context, story: Timeline, c: Palette) {
  const {totals,project:{settings}} = story
  const metrics = [[String(totals.places),'nơi']]
  if (settings.showKm) metrics.push([number.format(totals.km),'km'])
  if (settings.showDates) metrics.push([String(totals.days),'ngày'])
  card(ctx,c)
  metrics.forEach(([value,unit],i) => {
    const w = 936/metrics.length
    const x = 72+w*(i+.5)
    text(ctx,value!,x,1410,62,c.ink,w-40)
    text(ctx,unit!,x,1473,31,c.muted)
    if (i) {
      ctx.fillStyle = c.muted+'55'
      ctx.fillRect(x-w/2,1393,2,83)
    }
  })
}

function heading(ctx: Context, story: Timeline, c: Palette) {
  const {title,subtitle,routeColor} = story.project.settings
  ctx.strokeStyle = routeColor
  ctx.lineWidth = 5
  ctx.beginPath()
  ctx.moveTo(423,293)
  ctx.lineTo(499,293)
  ctx.moveTo(581,293)
  ctx.lineTo(657,293)
  ctx.stroke()
  ctx.fillStyle = routeColor
  ctx.beginPath()
  ctx.moveTo(540,265)
  ctx.quadraticCurveTo(543,290,567,293)
  ctx.quadraticCurveTo(543,296,540,321)
  ctx.quadraticCurveTo(537,296,513,293)
  ctx.quadraticCurveTo(537,290,540,265)
  ctx.fill()
  text(ctx,title,540,389,88,c.ink,936)
  text(ctx,subtitle,540,478,39,c.muted)
}

export function captions(ctx: Context, story: Timeline, frame: Frame, c: Palette, layout: ReturnType<typeof footer>) {
  if (frame.phase.kind === 'leg') legCard(ctx,story,frame,c)
  else {
    heading(ctx,story,c)
    if (frame.phase.kind === 'outro') summary(ctx,story,c)
  }
  for (const {value,y,size} of layout.lines) text(ctx,value,540,y,size,size===22 ? c.muted : c.ink,900,c.paper)
}
