import { Pen } from './pen'
import { classics } from './packs/classics'
import { vietnam } from './packs/vietnam'
import { asia } from './packs/asia'
import { world } from './packs/world'
import type { StickerDef } from './types'

export type StickerId = StickerDef['id']
export const stickers = [...classics, ...vietnam, ...asia, ...world]
export const stickerById = new Map(stickers.map(def => [def.id, def]))

// Composite once so the caller's opacity and the drop shadow apply to the entire sticker.
let surface: HTMLCanvasElement | OffscreenCanvas | undefined
/** Draws a sticker centred on (x, y), about `size` px across. `t` = seconds since it appeared, for small idle motion. Pure. */
export function drawSticker(
  ctx: CanvasRenderingContext2D,
  id: StickerId,
  x: number,
  y: number,
  size: number,
  t: number,
): void {
  const def = stickerById.get(id)
  if (!def || !(size > 0)) return
  const pen = new Pen()
  def.draw(pen, t)
  const pixels = 400
  surface ??=
    typeof OffscreenCanvas === 'function'
      ? new OffscreenCanvas(pixels, pixels)
      : document.createElement('canvas')
  if (surface.width !== pixels || surface.height !== pixels) surface.width = surface.height = pixels
  const layer = surface.getContext('2d')!
  layer.resetTransform()
  layer.clearRect(0, 0, pixels, pixels)
  layer.translate(pixels / 2, pixels / 2)
  layer.scale(pixels / 232, pixels / 232)
  pen.paint(layer)
  ctx.save()
  ctx.shadowColor = '#08172c55'
  ctx.shadowBlur = size * 0.038
  ctx.shadowOffsetX = 0
  ctx.shadowOffsetY = size * 0.027
  ctx.drawImage(surface, x - size * 0.58, y - size * 0.58, size * 1.16, size * 1.16)
  ctx.restore()
}
