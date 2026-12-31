import { describe, expect, it } from 'vitest'
import type { Leg, Place, TripProject } from '../types'
import { arc, timeline } from './timeline'

const place = (name: string, lng: number, lat: number): Place => ({ name, lng, lat })
const hn = place('Hà Nội', 105.85, 21.03)
const dn = place('Đà Nẵng', 108.21, 16.05)
const ha = place('Hội An', 108.33, 15.88)
const paris = place('Paris', 2.35, 48.86)
const leg = (from: Place, to: Place): Leg => ({
  id: from.name, from, to, mode: 'plane', sticker: 'none', startDate: '2026-01-01', endDate: '2026-01-03',
})
function build(legs: Leg[], duration = 30) {
  const settings: TripProject['settings'] = {
    duration, title: '', subtitle: '', showDates: true, showKm: true, routeColor: '#ed5234', theme: 'light',
  }
  return timeline({ settings, legs }, legs.map(arc))
}
describe('story clock', () => {
  it('crossfades the completed scene into each new phase for 0.36 seconds', () => {
    const t = build([leg(hn,dn),leg(dn,ha),leg(ha,hn)])
    t.phases.slice(1).forEach((phase,i) => {
      const start = t.at(phase.start)
      expect(start.transition?.from.phase).toEqual(t.phases[i])
      expect(start.transition?.mix).toBe(0)
      const middle = t.at(phase.start+.18)
      expect(middle.transition?.mix).toBeCloseTo(.5)
      expect(middle.transition?.from.camera).toEqual(middle.camera)
      if (i) expect(middle.transition?.from.progress).toBe(1)
      expect(t.at(phase.start+.37).transition).toBeUndefined()
    })
  })
  it('spends longer easing large zoom changes while holding the departing vehicle', () => {
    const t = build([leg(hn,dn),leg(dn,ha),leg(ha,dn),leg(dn,paris)])
    const short = t.phases[2]!
    const frame = (s:number) => t.at(short.start+s)
    expect(frame(1).progress).toBe(0)
    expect(frame(1).camera.zoom).toBeLessThan(t.paths[1]!.camera.zoom-.5)
    const seconds = short.end-short.start
    expect(frame(seconds*.65).progress).toBeGreaterThan(.1)
    expect(frame(seconds*.95).progress).toBe(1)
    const speeds = Array.from({length:Math.floor(seconds*30)},(_,i) =>
      Math.abs(frame(i/30).camera.zoom-frame((i+1)/30).camera.zoom)*30)
    expect(speeds[0]).toBeLessThan(.3)
    expect(Math.max(...speeds)).toBeLessThan(5.8)
  })
  it('compresses fades with short phases and still reaches each destination', () => {
    const t = build(Array.from({length:30},()=>leg(hn,dn)),15)
    for (const p of t.phases.slice(1,-1)) {
      const at = (f:number) => t.at(p.start+f*(p.end-p.start))
      expect(at(.01).transition?.mix).toBeLessThan(.02)
      expect(at(.4).transition).toBeUndefined()
      expect(at(.96).progress).toBe(1)
    }
  })
  it('counts the union of inclusive date ranges, skipping gaps and duplicated days', () => {
    const march = {...leg(dn,ha),startDate:'2026-03-01',endDate:'2026-03-05'}
    const feb = {...leg(hn,dn),startDate:'2026-02-01',endDate:'2026-02-02'}
    expect(build([march,feb,{...march,startDate:'2026-03-03'}]).totals.days).toBe(7)
    expect(build([feb,{...feb,startDate:'2026-02-02',endDate:'2026-02-03'}]).totals.days).toBe(3)
    expect(build([]).totals.days).toBe(0)
  })
  it('shares time by distance without starving the short leg', () => {
    const t = build([leg(dn, ha), leg(ha, paris)])
    expect(t.phases.map(p => p.kind)).toEqual(['intro', 'leg', 'leg', 'outro'])
    expect(t.phases[1]!.start).toBe(2.5)
    expect(t.phases[3]!.start).toBe(26.5)
    expect(t.phases[1]!.end).toBeGreaterThan(5)
    expect(t.phases[1]!.end).toBeLessThan(14.5)
    expect(t.at(100).phase.kind).toBe('outro')
    expect(t.at(-3)).toEqual(t.at(0))
  })
  it.each([0, 1, 30, 75])('keeps exact duration with %i legs', n => {
    const t = build(Array.from({ length: n }, () => leg(dn, dn)), 4.25)
    expect(t.phases.at(-1)!.end).toBe(4.25)
    t.phases.forEach((p, i) => {
      expect(p.end).toBeGreaterThan(p.start)
      expect(p.start).toBe(t.phases[i-1]?.end ?? 0)
      expect(Number.isFinite(t.at(p.start).camera.zoom)).toBe(true)
    })
  })
  it('keeps the camera continuous on a round trip with repeated places', () => {
    const t = build([leg(hn, dn), leg(dn, ha), leg(ha, ha), leg(ha, hn)])
    for (const p of t.phases.slice(1)) {
      const before = t.at(p.start - 1e-7).camera
      const after = t.at(p.start).camera
      for (const key of ['x','y','zoom'] as const) expect(before[key]).toBeCloseTo(after[key], 5)
    }
    expect(t.at(30).camera).toEqual(t.at(0).camera)
    expect(t.totals.places).toBe(3)
    expect(t.totals.days).toBe(3)
  })
  it('uses local zoom for short legs and keeps flights visible', () => {
    expect(build([leg(dn, ha)]).at(14.5).camera.zoom).toBeGreaterThan(10)
    expect(build([leg(hn, paris)]).at(14.5).camera.zoom).toBeLessThan(4)
    expect(arc(leg(hn, paris)).distanceKm).toBeGreaterThan(9000)
  })
  it('keeps both endpoints clear of the card during travel', () => {
    for (const route of [leg(hn,dn), leg(dn,ha), leg(hn,paris)]) {
      const t = build([route])
      for (let sec=3; sec<26; sec+=.25) {
        const camera = t.at(sec).camera
        for (const p of [t.paths[0]!.points[0]!,t.paths[0]!.points.at(-1)!]) {
          const scale = 512*2**camera.zoom
          expect(Math.abs(p.x-camera.x)*scale).toBeLessThan(480)
          expect(Math.abs(p.y-camera.y)*scale).toBeLessThan(365)
        }
      }
    }
  })
  it('unwraps successive routes across the antimeridian, including the return', () => {
    const a = place('A', 179, 13), b = place('B', -179, 13)
    const t = build([leg(a,b), leg(b,a)])
    expect(t.paths[0]!.points.at(-1)!.x).toBeCloseTo(1+1/360)
    expect(t.paths[1]!.points[0]!.x).toBeCloseTo(1+1/360)
    expect(t.at(0).camera.zoom).toBeGreaterThan(7)
    expect(arc(leg(a,b)).distanceKm).toBeLessThan(230)
  })
  it('moves by path length and is independent of seek order', () => {
    const t = build([leg(hn, dn)])
    const mid = t.at(14.5)
    expect(mid.progress).toBeCloseTo(0.5)
    t.at(29)
    expect(t.at(14.5)).toEqual(mid)
  })
})
