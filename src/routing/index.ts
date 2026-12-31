import type { Leg, LegRoute } from '../types'
import { curve, roadPoints, validPoints } from './geometry'

const storageKey = 'travel-map:roads:v1'
function cache(): [string, LegRoute][] {
  try {
    const entries = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return entries
      .slice(-40)
      .filter(
        ([key, r]: [string, LegRoute]) =>
          typeof key === 'string' &&
          r?.approximate === false &&
          Number.isFinite(r.distanceKm) &&
          r.distanceKm > 0 &&
          validPoints(r.coordinates) &&
          r.coordinates.length <= 600,
      )
  } catch {
    return []
  }
}

let lastStart = -Infinity
async function road(leg: Leg, key: string, fallback: LegRoute, signal: AbortSignal): Promise<LegRoute> {
  while (Date.now() - lastStart < 1000) {
    await new Promise((resolve) => setTimeout(resolve, 1000 - (Date.now() - lastStart)))
    signal.throwIfAborted()
  }
  lastStart = Date.now()
  const timeout = new AbortController()
  const timer = setTimeout(() => timeout.abort(), 10000)
  try {
    const response = await fetch(
      'https://router.project-osrm.org/route/v1/driving/' + key + '?overview=full&geometries=geojson',
      { signal: AbortSignal.any([signal, timeout.signal]) },
    )
    if (!response.ok) return fallback
    const data = await response.json()
    // OSRM can find a road on a different island by snapping across water.
    if (data.waypoints?.some((point: { distance: number }) => point.distance > 10000)) return fallback
    const route = data.routes?.[0]
    const distanceKm = route?.distance / 1000
    if (
      data.code !== 'Ok' ||
      !Number.isFinite(distanceKm) ||
      distanceKm <= 0 ||
      distanceKm + 2 < fallback.distanceKm * 0.95 ||
      distanceKm > Math.max(100, fallback.distanceKm * 6) ||
      !validPoints(route?.geometry?.coordinates)
    )
      return fallback
    const result = {
      distanceKm,
      coordinates: roadPoints(route.geometry.coordinates, leg),
      approximate: false,
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify([...cache().slice(-39), [key, result]]))
    } catch {
      /* Private browsing or quota exceeded. */
    }
    return result
  } catch {
    signal.throwIfAborted()
    return fallback
  } finally {
    clearTimeout(timer)
  }
}

interface RequestState {
  controller: AbortController
  promise: Promise<LegRoute>
  users: number
}
const pending = new Map<string, RequestState>()

export async function resolveRoute(leg: Leg, signal?: AbortSignal): Promise<LegRoute> {
  signal?.throwIfAborted()
  const fallback = curve(leg)
  if (!['car', 'motorbike'].includes(leg.mode) || fallback.distanceKm < 1e-7 || fallback.distanceKm > 15000)
    return fallback
  const { from, to } = leg
  const key = `${from.lng},${from.lat};${to.lng},${to.lat}`
  const hit = cache().find(([k]) => k === key)
  if (hit) return hit[1]
  let request = pending.get(key)
  if (!request) {
    const controller = new AbortController()
    const promise = road(leg, key, fallback, controller.signal).finally(() => {
      if (pending.get(key)?.controller === controller) pending.delete(key)
    })
    request = { controller, promise, users: 0 }
    pending.set(key, request)
  }
  const shared = request
  shared.users++
  return new Promise<LegRoute>((resolve, reject) => {
    const abort = () => reject(signal!.reason)
    signal?.addEventListener('abort', abort, { once: true })
    shared.promise.then(resolve, reject).finally(() => signal?.removeEventListener('abort', abort))
  }).finally(() => {
    if (--shared.users === 0 && pending.get(key) === shared) {
      pending.delete(key)
      shared.controller.abort()
    }
  })
}
