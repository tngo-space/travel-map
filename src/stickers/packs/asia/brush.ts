import type { StickerDef } from '../../types'
import { Pen, ink, white, teal, sky, red, gold, pink, tau } from '../../pen'
export * from '../../pen'
export const green = '#74c86d',
  pine = '#237968',
  sand = '#f8d493',
  clay = '#cf694a',
  stone = '#9eacc2',
  wood = '#985644',
  plum = '#965aa7'
type Spot = [number, number, number]
export function place(
  id: string,
  label: string,
  spots: Spot[],
  draw: StickerDef['draw'],
  country?: string,
): StickerDef {
  return { id, label, spots: spots.map(([lat, lng, km]) => ({ lat, lng, km })), draw, ...(country ? { country } : {}) }
}
export function pair(p: Pen, x: number, y: number, fn: () => void, scale = 1) {
  for (const s of [-1, 1]) p.group(s * x, y, 0, fn, scale, s < 0)
}
export function glint(p: Pen, t: number, x: number, y: number, color = gold) {
  p.star(x, y, 9 + 3 * Math.sin(t * 3), color)
}
export function sun(p: Pen, t: number, x: number, y: number, r = 22, color = gold) {
  p.oval(x, y + 4 * Math.sin(t * 2), r, r, color, 3.5)
}
export function cloud(p: Pen, t: number, x: number, y: number, s = 1) {
  p.group(
    x + 6 * Math.sin(t * 2),
    y,
    0,
    () => p.path('M-32 7Q-42 -5 -23 -7C-20 -28 5 -28 9 -13Q24 -16 24 -6Q37 -5 32 7Z', white, 3),
    s,
  )
}
export function waves(p: Pen, y = 58, color = sky) {
  p.group(0, y, 0, () => {
    p.path('M-86 0Q-64 -11 -45 0Q-21 10 0 0Q20 -11 44 0Q64 9 86 0L69 15Q39 26 -7 19Q-57 26 -77 12Z', color)
    p.line('M-53 10h21M-4 11h14M31 9h19', 2.5)
  })
}
export function palm(p: Pen, x: number, y: number, s = 1, a = 0) {
  p.group(
    x,
    y,
    a,
    () => {
      p.path('M-8 74Q7 35 -2 0H5Q16 37 3 74Z', sand)
      p.path(
        'M0 0Q-32 -16 -41 13L-11 5Q-31 16 -23 34L2 8Q16 11 27 29Q33 4 10 1L39 5Q26 -20 6 -8Q7 -25 -22 -23Z',
        green,
        3,
      )
      p.dot(1, 6, 5, wood)
    },
    s,
  )
}
export function flower(p: Pen, x: number, y: number, r: number, color = pink, angle = 0) {
  p.group(
    x,
    y,
    angle,
    () => {
      for (let i = 0; i < 5; i++)
        p.group(0, 0, (i * tau) / 5, () => p.path('M0 1C-28 -23 9 -45 12 -25Q15 -11 0 1Z', color, 2.8))
      p.oval(0, 0, 8, 8, gold, 2.5)
    },
    r / 33,
  )
}
export function roof(p: Pen, x: number, y: number, w: number, color = teal) {
  p.group(
    x,
    y,
    0,
    () => {
      p.path('M-56 2Q-35 3 -23 -16H23Q34 2 56 2L47 11H-47Z', color, 3.5)
      p.line('M-43 4H43M-27 -16H27', 2.5)
    },
    w / 56,
  )
}
export function steps(p: Pen, y: number, w: number, color = white) {
  p.group(0, y, 0, () => p.path('M-76 0H76V9H85V19H-85V9H-76ZM-76 9H76', color, 3.5), w / 85)
}
export function arch(p: Pen, x: number, y: number, s: number, color = ink) {
  p.group(x, y, 0, () => p.path('M-14 0V-23Q-14 -34 0 -42Q14 -34 14 -23V0Z', color, 2.8), s)
}
export function dome(p: Pen, x: number, y: number, s: number, color = gold) {
  p.group(
    x,
    y,
    0,
    () => {
      p.path('M-25 0C-44 -28 -9 -37 0 -51C10 -37 44 -28 25 0Z', color, 3.5)
      p.line('M0 -51V-62M-26 0H26', 3)
      p.path('M-22 -10Q-28 -23 -5 -38Q-16 -24 -15 -10Z', '#ffffff88', 0)
    },
    s,
  )
}
export function steam(p: Pen, t: number, x: number, y: number) {
  for (let i = -1; i <= 1; i++)
    p.group(x + 22 * i, y + 5 * Math.sin(t * 3 + i), 0.1 * Math.sin(2 * t + i), () =>
      p.path('M0 0C-22 -17 7 -21 -4 -38C19 -21 -4 -14 5 0Z', white, 2.5),
    )
}
export function stupa(p: Pen, x: number, y: number, s: number, color = gold) {
  p.group(
    x,
    y,
    0,
    () => {
      p.path('M-35 0V-12H-26V-23Q-12 -25 -10 -53L-5 -60L0 -99L5 -60L10 -53Q12 -25 26 -23V-12H35V0Z', color, 3.5)
      p.line('M-26 -12H26M-24 -23H24M-10 -50H10M-7 -59H7', 2.6)
      p.dot(0, -97, 3, red)
    },
    s,
  )
}
export function karst(p: Pen, x: number, y: number, s: number, color = pine) {
  p.group(
    x,
    y,
    0,
    () => {
      p.path('M-35 0L-25 -39L-29 -61L-15 -96L-2 -100L6 -91L14 -96L26 -69L22 -31L35 0Z', color)
      p.path('M-27 -4L-17 -39L-20 -60L-9 -86L-8 -45L-1 -52L-6 -6Z', '#ffffff4d', 0)
    },
    s,
  )
}
