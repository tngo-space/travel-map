import { expect, it } from 'vitest'
import { locateLabel, locateSeaLabel, seaLabels, visitPriorities } from './labels'
import { cardLines, footerLayout } from './captions'
import { project } from './timeline'

it('keeps both words of a long name and balances multi-word airport names', () => {
  const measure=(s:string)=>s.length*22
  expect(cardLines('Kyoto',measure)).toEqual(['Kyoto'])
  expect(cardLines('Fujikawaguchiko',measure)).toEqual(['Fujikawaguchiko'])
  expect(cardLines('Capital City International Airport',measure)).toEqual(['Capital City','International Airport'])
})
it('can place a name next to an arriving vehicle without covering a sticker', () => {
  const pin = {x:880,y:790}
  const label = locateLabel(pin,90,38,[{...pin,w:74,h:74},{x:890,y:1067,w:185,h:185}],[],84)
  expect(label?.x).toBeLessThan(795)
})
it('keeps the destination label in view between a departing vehicle and nearby pins', () => {
  const pin={x:445,y:895}
  const occupied=[{...pin,w:74,h:74},{x:708,y:735,w:186,h:186},{x:668,y:1060,w:36,h:36}]
  const box=locateLabel(pin,195,37,occupied,[],86)
  expect(box).toBeDefined()
  expect(box!.x-box!.w).toBeGreaterThanOrEqual(26)
  expect(box!.x+box!.w).toBeLessThan(630)
})

it('places names on the free side of a route and avoids markers', () => {
  const pin = {x:760,y:960}
  const right = [{x:890,y:960}]
  const label = locateLabel(pin,90,32,[],right)
  expect(label?.x).toBeLessThan(pin.x)
  const blocked = locateLabel(pin,90,32,[{x:630,y:960,w:30,h:30}],right)
  expect(blocked?.y).not.toBe(960)
})
it('projects Vietnamese maritime labels in the current world copy, only in view', () => {
  const center = project(112,13)
  expect(seaLabels({...center,zoom:5}).map(l=>l.name)).toEqual([
    'Quần đảo Hoàng Sa','Quần đảo Trường Sa','Biển Đông',
  ])
  expect(seaLabels({...center,x:center.x+1,zoom:5})).toHaveLength(3)
  expect(seaLabels({...project(2,49),zoom:6})).toHaveLength(0)
  expect(seaLabels({...project(112,16.5),zoom:7})[0]).toMatchObject({x:540,y:960})
})

it('prefers the most visited overview pin, breaking ties at the start', () => {
  const a={lat:21,lng:106,name:'Start'}, b={lat:21.1,lng:106.1,name:'Village'}, c={lat:20,lng:105,name:'Town'}
  const rank=visitPriorities([{from:a,to:b},{from:b,to:c},{from:c,to:b},{from:b,to:c}])
  expect(rank.get('21.1,106.1')).toBeGreaterThan(rank.get('21,106')!)
  expect(rank.get('20,105')).toBe(rank.get('21.1,106.1'))
  const tied=visitPriorities([{from:a,to:b}])
  expect(tied.get('21,106')).toBeGreaterThan(tied.get('21.1,106.1')!)
})

const measureFooter = (_s:string,size:number) => size===40 ? 506 : 340
const intro = footerLayout('intro','01.01.2026  –  31.12.2026',measureFooter)

it('keeps Trường Sa clear of the intro dates and attribution when the lower slot is blocked', () => {
  const pin={x:383,y:1406}
  expect(intro.card).toBeUndefined()
  expect(intro.boxes).toHaveLength(2)
  expect(intro.boxes[0]!.w).toBeLessThan(270)
  const occupied=[...intro.boxes,{x:333,y:1314,w:118,h:17}]
  const box=locateSeaLabel(pin,121,occupied)
  expect(box).toBeDefined()
  expect(box!.y+box!.h).toBeLessThan(1426)
  expect(box!.y-box!.h).toBeGreaterThan(1331)
  expect(locateSeaLabel(pin,121,occupied)).toEqual(box)
})
it('moves the intro label smoothly to the first card edge',()=>{
  const p={x:383,y:1406}
  const {card,boxes}=footerLayout('leg','',measureFooter)
  const rows=Array.from({length:10},(_,i)=>locateSeaLabel(p,121,intro.boxes,undefined,{approach:i/9})!.y)
  for (let i=1;i<rows.length;i++) expect(Math.abs(rows[i]!-rows[i-1]!)).toBeLessThan(8)
  expect(rows.at(-1)).toBe(locateSeaLabel(p,121,boxes,card)!.y)
})
it('slides a maritime label sideways when a stack of place labels blocks the center', () => {
  const box=locateSeaLabel({x:540,y:855},121,[{x:540,y:855,w:84,h:290}])
  expect(box).toBeDefined()
  expect(Math.abs(box!.x-540)).toBeGreaterThanOrEqual(205)
  expect(Math.abs(box!.y-855)).toBeLessThan(100)
})
it.each(['leg','outro'] as const)('places names above a %s card or omits them when no room remains', kind=>{
  const {boxes,card}=footerLayout(kind,'',measureFooter)
  const p={x:383,y:1406}
  const box=locateSeaLabel(p,121,boxes,card)
  expect(box!.y+box!.h).toBeLessThan(1351)
  expect(locateSeaLabel(p,121,[...boxes,{x:540,y:960,w:540,h:960}],card)).toBeUndefined()
})
