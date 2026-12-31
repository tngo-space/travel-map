import type { TravelMode } from '../types'

const ink = '#172d47',
  glass = '#a6e5f7',
  cream = '#fff9e8',
  gold = '#ffbb46'
type Layer = [path: string, fill: string, stroke?: number]
const circle = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
function wheels(x: number, y: number, r: number): Layer[] {
  const pair = (size: number) => circle(-x, y, size) + circle(x, y, size)
  return [
    [pair(r), ink],
    [pair(r * 0.59), cream, 0],
    [pair(r * 0.26), ink, 0],
  ]
}
const artwork: Record<TravelMode, Layer[]> = {
  plane: [
    [
      'M-41 -4L-48 -18L-42 -19L-29 -7L-10 -7L-25 -42Q-24 -47 -16 -45L12 -8L33 -7Q59 0 33 7L12 8L-16 45Q-24 47 -25 42L-10 7L-29 7L-42 19L-48 18L-41 4Z',
      'body',
    ],
    ['M-36 0Q-32 -5 -21 -5H31Q49 0 31 5H-21Q-32 5 -36 0', cream, 0],
    ['M25 -4Q35 0 25 4L22 3Q26 0 22 -3Z', ink, 0],
    ['M-21 -39L-15 -40L-10 -33L-18 -32ZM-21 39L-15 40L-10 33L-18 32Z', cream, 0],
  ],
  car: [
    [
      'M-46 11V-5L-37 -20Q-34 -25 -26 -25H7Q15 -25 20 -19L32 -6L41 -4Q47 -2 47 6V14Q47 18 40 18H-40Q-46 18 -46 11Z',
      'body',
    ],
    ['M-36 -6L-29 -19H-10V-6ZM-4 -19H8Q12 -19 16 -15L24 -6H-4Z', glass, 2],
    ['M-44 0H-38V7H-44ZM38 0H45V6H38Z', gold, 1],
    ['M-3 0H6V3H-3Z', ink, 0],
    ...wheels(28, 17, 10),
  ],
  motorbike: [
    ...wheels(31, 19, 15),
    ['M-31 19L-17 -3H14L-3 20Z', 'body'],
    ['M28 20L13 -16H6V-21H18L34 18Z', cream],
    ['M-41 0Q-34 -8 -21 -6L-11 -4Q-2 -15 12 -8L17 1L4 12H-12L-22 1Z', 'body'],
    ['M-36 -9H-12L-7 -3H-33Z', ink],
    ['M-12 -10L-4 -25Q2 -30 7 -24L18 -17L14 -13L3 -18L0 -9L9 -3L2 15H-6L-3 2L-14 -4Z', ink],
    [circle(3, -33, 10), gold],
    ['M4 -36H14V-30H6Z', glass, 2],
    [circle(23, -9, 5), gold, 2],
  ],
  train: [
    ['M-44 -18Q-44 -24 -36 -24H15Q26 -24 32 -16L46 4Q51 15 38 18H-44Z', 'body'],
    ['M-43 3H42L46 9H-43Z', cream, 0],
    ['M18 -18H23Q26 -18 29 -13L36 -3H18ZM-37 -17H-25V-5H-37ZM-19 -17H-7V-5H-19ZM-1 -17H11V-5H-1Z', glass, 2],
    ['M-36 18H31L26 24H-31Z', ink],
    ['M-46 28H43V31H-46Z', ink, 1],
    ['M-21 -24L-9 -34H7L-6 -24Z', cream, 3],
  ],
  boat: [
    ['M-30 1L-24 -20H15L28 1Z', cream],
    ['M-20 -14H-6V-4H-22ZM0 -14H12L18 -4H0Z', glass, 2],
    ['M-16 -21V-33H-2V-21Z', gold],
    ['M-47 -1H4L47 -9Q41 10 25 20H-34Z', 'body'],
    [circle(-25, 7, 3) + circle(-13, 7, 3) + circle(-1, 7, 3), cream, 1],
    [
      'M-45 24Q-34 30 -22 23Q-10 30 1 23Q13 30 24 23Q35 30 44 24V29Q35 35 24 29Q13 35 1 29Q-10 35 -22 29Q-34 35 -45 29Z',
      glass,
      2,
    ],
  ],
}

const paths = new Map<string, Path2D>()
export function drawVehicle(
  ctx: CanvasRenderingContext2D,
  mode: TravelMode,
  x: number,
  y: number,
  headingRad: number,
  size: number,
  color: string,
): void {
  ctx.save()
  ctx.translate(x, y)
  const flip = mode !== 'plane' && Math.cos(headingRad) < 0
  ctx.rotate(mode === 'plane' ? headingRad : Math.sin(headingRad) * (flip ? -0.21 : 0.21))
  ctx.scale(((flip ? -1 : 1) * size) / 100, size / 100)
  ctx.lineJoin = 'round'
  for (const border of [true, false]) {
    ctx.shadowColor = border ? '#071a3440' : 'transparent'
    ctx.shadowBlur = border ? size * 0.06 : 0
    ctx.shadowOffsetY = border ? size * 0.035 : 0
    for (const [d, fill, width = 3] of artwork[mode]) {
      if (border && !width) continue
      if (!paths.has(d)) paths.set(d, new Path2D(d))
      const p = paths.get(d)!
      ctx.fillStyle = border ? 'white' : fill === 'body' ? color : fill
      ctx.fill(p)
      ctx.strokeStyle = border ? 'white' : ink
      ctx.lineWidth = border ? width + 6 : width
      if (width) ctx.stroke(p)
    }
  }
  ctx.restore()
}

const icons: Record<TravelMode, string> = {
  plane:
    'M21 3Q19 1 16 5L13 8L4 6L2 8L10 12L6 17L3 16L2 17L7 22L8 21L7 18L12 14L16 22L18 20L16 11L19 8Q23 5 21 3Z',
  car:
    'M2 15V10L5 6H14L18 10L22 11V16H19M13 16H10M3 10H18M10 6V10' + circle(7, 16, 2.5) + circle(16, 16, 2.5),
  motorbike: circle(5, 16, 3.5) + circle(19, 16, 3.5) + 'M5 16L9 10H16L11 16H5M19 16L15 6H12M5 9H8L11 16',
  train: 'M2 17V5H14Q17 5 19 9L22 14Q22 17 19 17ZM2 12H21M7 5V12M13 5V12M2 20H21',
  boat: 'M2 12L21 10L17 17H6ZM6 11L7 6H14L17 10M10 6V3M2 20Q5 22 8 20Q12 22 16 20Q19 22 22 20',
}
export function vehicleSvg(mode: TravelMode): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[mode]}"/></svg>`
}
