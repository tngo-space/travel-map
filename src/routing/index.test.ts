import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { resolveRoute } from './index'
import type { Leg } from '../types'

const leg: Leg = {
  id: '1',
  startDate: '',
  endDate: '',
  mode: 'car',
  from: { name: 'A', lng: 179, lat: 0 },
  to: { name: 'B', lng: -179, lat: 0 },
}
let epoch = Date.now()
const fetchMock = vi.fn()
const ok = () =>
  Response.json({
    code: 'Ok',
    routes: [
      {
        distance: 250000,
        geometry: {
          coordinates: Array.from({ length: 1001 }, (_, i) => [((179 + i / 500 + 180) % 360) - 180, 0]),
        },
      },
    ],
  })
beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime((epoch += 100000))
  vi.stubGlobal('fetch', fetchMock.mockReset())
  vi.stubGlobal('localStorage', { getItem: vi.fn(() => '{'), setItem: vi.fn() })
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})
it.each(['plane', 'train', 'boat'] as const)('curves %s over the dateline', async (mode) => {
  const r = await resolveRoute({ ...leg, mode })
  expect(r.distanceKm).toBeCloseTo(222.39, 1)
  expect(r.approximate).toBe(mode !== 'plane')
  expect(r.coordinates.at(-1)).toEqual([181, 0])
  expect(r.coordinates.some(([, y]) => Math.abs(y) > 0.05)).toBe(true)
})
it('handles identical points and antipodes', async () => {
  for (const lng of [179, -1]) {
    const r = await resolveRoute({ ...leg, mode: 'plane', to: { ...leg.to, lng } })
    expect(r.coordinates.flat().every(Number.isFinite)).toBe(true)
    expect(r.distanceKm).toBeCloseTo(lng === 179 ? 0 : 20015.11, 1)
  }
})
it('shares road requests, isolates cancellation and persists simplified geometry', async () => {
  fetchMock.mockResolvedValueOnce(ok())
  const ac = new AbortController()
  const first = resolveRoute(leg, ac.signal)
  const second = resolveRoute({ ...leg, mode: 'motorbike' })
  ac.abort()
  await expect(first).rejects.toMatchObject({ name: 'AbortError' })
  const r = await second
  expect(r.coordinates.length).toBeLessThanOrEqual(600)
  expect(r.coordinates.at(-1)).toEqual([181, 0])
  expect(r.distanceKm).toBe(250)
  vi.mocked(localStorage.getItem).mockReturnValue(vi.mocked(localStorage.setItem).mock.calls[0]![1])
  expect(await resolveRoute(leg)).toEqual(r)
  expect(fetchMock).toHaveBeenCalledTimes(1)
})
it('retries failed routes with spacing and tolerates quota errors', async () => {
  fetchMock.mockResolvedValueOnce(Response.json({ code: 'NoRoute' })).mockResolvedValueOnce(ok())
  vi.mocked(localStorage.setItem).mockImplementation(() => {
    throw Error()
  })
  expect((await resolveRoute(leg)).approximate).toBe(true)
  const retry = resolveRoute(leg)
  await vi.advanceTimersByTimeAsync(999)
  expect(fetchMock).toHaveBeenCalledTimes(1)
  await vi.advanceTimersByTimeAsync(1)
  expect((await retry).approximate).toBe(false)
})
it('falls back when OSRM snaps a waypoint far offshore', async () => {
  fetchMock.mockResolvedValueOnce(
    Response.json({ ...(await ok().json()), waypoints: [{ distance: 70000 }, { distance: 4 }] }),
  )
  expect((await resolveRoute(leg)).approximate).toBe(true)
  expect(localStorage.setItem).not.toHaveBeenCalled()
})
it('times out and releases a hung request', async () => {
  fetchMock.mockImplementationOnce(
    (_, { signal }) =>
      new Promise((_, reject) => {
        signal.addEventListener('abort', () => reject(signal.reason))
      }),
  )
  const result = resolveRoute(leg)
  await vi.advanceTimersByTimeAsync(10000)
  expect((await result).approximate).toBe(true)
  expect(localStorage.setItem).not.toHaveBeenCalled()
})
it('skips OSRM for antipodal trips and cancelled callers', async () => {
  await expect(resolveRoute(leg, AbortSignal.abort())).rejects.toMatchObject({ name: 'AbortError' })
  expect((await resolveRoute({ ...leg, to: { ...leg.to, lng: -1 } })).approximate).toBe(true)
  expect(fetchMock).not.toHaveBeenCalled()
})
