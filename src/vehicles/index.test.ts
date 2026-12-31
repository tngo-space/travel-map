import { expect, it } from 'vitest'
import { vehicleSvg } from './index'
it('provides five distinct monochrome icons', () => {
  const icons = (['plane', 'car', 'motorbike', 'train', 'boat'] as const).map(vehicleSvg)
  expect(new Set(icons).size).toBe(5)
  for (const svg of icons) expect(svg).toContain('currentColor')
})
