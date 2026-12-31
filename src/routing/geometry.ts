import type { Leg, LegRoute } from '../types'
export type Point = [number, number]
const rad = Math.PI / 180
const near = (x: number, ref: number) => x + 360 * Math.round((ref - x) / 360)

export function curve({ from, to, mode }: Leg): LegRoute {
  const x = from.lng,
    y = from.lat,
    end = near(to.lng, x)
  const dx = end - x,
    dy = to.lat - y
  const a = y * rad,
    b = to.lat * rad,
    d = dx * rad
  const east = Math.sin(d) * Math.cos(b)
  const north = Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(d)
  const angle = Math.atan2(
    Math.hypot(east, north),
    Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos(d),
  )
  const distanceKm = angle * 6371.0088
  const bearing = Math.atan2(east, north)
  const coordinates: Point[] = [[x, y]]
  const count = distanceKm < 1e-7 ? 1 : Math.max(64, Math.ceil(distanceKm / 40))
  // Offset short arcs perpendicular to travel in a local equirectangular projection.
  const scale = Math.max(0.1, Math.cos((a + b) / 2))
  const bend = 0.36 * Math.max(0, 1 - distanceKm / 3500)
  for (let i = 1; i < count; i++) {
    const t = i / count,
      s = Math.sin(angle * t),
      c = Math.cos(angle * t)
    const lat = Math.asin(Math.max(-1, Math.min(1, Math.sin(a) * c + Math.cos(a) * s * Math.cos(bearing))))
    const lng =
      x + Math.atan2(Math.sin(bearing) * s, Math.cos(a) * c - Math.sin(a) * s * Math.cos(bearing)) / rad
    const offset = bend * t * (1 - t)
    coordinates.push([
      near(lng - (dy * offset) / scale, coordinates.at(-1)![0]),
      Math.max(-90, Math.min(90, lat / rad + dx * offset * scale)),
    ])
  }
  coordinates.push([near(to.lng, coordinates.at(-1)![0]), to.lat])
  return { coordinates, distanceKm, approximate: mode !== 'plane' }
}

export function validPoints(value: unknown): value is Point[] {
  return (
    Array.isArray(value) &&
    value.length >= 2 &&
    value.every(
      (p) =>
        Array.isArray(p) &&
        p.length === 2 &&
        Number.isFinite(p[0]) &&
        Number.isFinite(p[1]) &&
        Math.abs(p[1]) <= 90,
    )
  )
}

// Sample by cumulative length so dense intersections do not dominate the point budget.
export function roadPoints(points: Point[], { from, to }: Leg): Point[] {
  const path: Point[] = [[from.lng, from.lat]]
  const lengths = [0]
  for (const [lng, lat] of [...points, [to.lng, to.lat] as Point]) {
    const [x, y] = path.at(-1)!
    const next = near(lng, x)
    const len = Math.hypot((next - x) * Math.cos(((lat + y) * rad) / 2), lat - y)
    if (!len) continue
    lengths.push(lengths.at(-1)! + len)
    path.push([next, lat])
  }
  if (path.length <= 600) return path
  let j = 1
  return Array.from({ length: 600 }, (_, i) => {
    if (!i || i === 599) return i ? path.at(-1)! : path[0]!
    const target = (lengths.at(-1)! * i) / 599
    while (lengths[j]! < target) j++
    const t = (target - lengths[j - 1]!) / (lengths[j]! - lengths[j - 1]!)
    const [x, y] = path[j - 1]!,
      [u, v] = path[j]!
    return [x + t * (u - x), y + t * (v - y)]
  })
}
