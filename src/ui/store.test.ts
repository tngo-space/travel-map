import { afterEach, it, expect, vi } from 'vitest'
import { sample, encode } from '../data/project'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.resetModules()
})
it('recovers from a damaged save, persists and rehydrates a valid replacement', async () => {
  let data = '{'
  vi.stubGlobal('localStorage', {
    getItem: () => data,
    setItem: (_: string, value: string) => {
      data = value
    },
  })
  const { useTrip } = await import('./store')
  expect(useTrip.getState().project.legs).toHaveLength(0)
  expect(useTrip.getState().warning).toBeTruthy()
  useTrip.getState().save(sample)
  expect(data).toEqual(encode(sample))
  vi.resetModules()
  expect((await import('./store')).useTrip.getState().project).toEqual(sample)
})
it('retains edits in memory and warns when storage is blocked', async () => {
  const denied = () => {
    throw Error('Denied')
  }
  vi.stubGlobal('localStorage', { getItem: denied, setItem: denied })
  const { useTrip } = await import('./store')
  useTrip.getState().save(sample)
  expect(useTrip.getState().project).toEqual(sample)
  expect(useTrip.getState().warning).toBeTruthy()
})
