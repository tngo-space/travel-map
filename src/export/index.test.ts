import { expect, it } from 'vitest'
import { exportSupport, exportVideo } from './index'
import type { StoryRenderer } from '../types'
it('reports unavailable WebCodecs outside the browser', async () => {
  expect(await exportSupport()).toMatchObject({
    supported: false,
    format: null,
    reason: expect.stringContaining('WebCodecs'),
  })
})
it('honors cancellation before probing or rendering', async () => {
  await expect(exportVideo({} as StoryRenderer, { signal: AbortSignal.abort() })).rejects.toMatchObject({
    name: 'AbortError',
  })
})
