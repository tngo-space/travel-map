import { Pen, ink, white, pink, red, gold, teal, blue, tau } from './pen'

function wheel(p: Pen, t: number) {
  p.oval(0, -25, 54, 54, '#c7effa', 4)
  p.oval(0, -25, 44, 44, white, 2.5)
  for (let i = 0; i < 10; i++) {
    const angle = (tau * i) / 10 + t * 0.16
    const x = 54 * Math.sin(angle),
      y = -25 - 54 * Math.cos(angle)
    p.line(`M0 -25L${x} ${y}`, 2.5)
    p.group(x, y, 0, () => p.path('M-8 -3Q0 -11 8 -3L6 7H-6Z', [red, teal, gold][i % 3]!, 2.5))
  }
  p.path('M-6 -25L-36 55H-23L0 -10L22 55H36L6 -25Z', blue, 3)
  p.oval(0, -25, 10, 10, gold, 3)
}
function fox(p: Pen) {
  const fur = '#ffeac1'
  p.path('M-19 18Q-60 -3 -51 28Q-43 53 -18 41Z', fur, 3)
  p.oval(0, 30, 26, 24, fur)
  p.oval(-13, 50, 11, 6, fur, 3)
  p.oval(13, 50, 11, 6, fur, 3)
  p.path('M-11 22L-21 45L-5 42L3 21Z', teal, 3)
  p.path('M-24 8H24L24 22Q-3 33 -24 22Z', teal, 3)
  p.path('M-31 -11L-29 -44L-9 -31Q0 -34 10 -31L31 -44L31 -10Q44 4 25 13Q1 24 -24 14Q-44 4 -31 -11Z', fur, 3.5)
  p.path('M-25 -32L-15 -25L-25 -20ZM25 -32L15 -25L25 -20Z', '#ed9878', 0)
  p.path('M-31 -5Q-14 -7 0 3Q13 -7 31 -5Q36 12 0 16Q-31 14 -31 -5Z', white, 0)
  p.dot(-14, -8, 3.5)
  p.dot(14, -8, 3.5)
  p.path('M-5 0Q0 -3 5 0L0 5Z', ink, 1)
  p.line('M-7 5Q0 12 6 5', 2)
  p.oval(-22, 1, 5, 3, pink, 0)
  p.oval(22, 1, 5, 3, pink, 0)
  p.line('M-33 10L-24 28', 2.5)
  p.oval(-23, 28, 8, 9, fur, 3)
}
function rabbit(p: Pen) {
  const fur = '#b96d45',
    tan = '#f7c695'
  p.oval(0, 29, 31, 26, fur)
  p.oval(0, 34, 18, 17, tan, 0)
  p.oval(-15, 50, 12, 6, fur, 3)
  p.oval(15, 50, 12, 6, fur, 3)
  for (const sign of [-1, 1])
    p.group(sign * 15, -35, sign * 0.29, () => {
      p.oval(0, 0, 10, 26, fur, 3.5)
      p.oval(0, 0, 4.5, 19, pink, 0)
    })
  p.oval(0, -1, 34, 26, fur, 3.5)
  p.oval(0, 8, 17, 12, tan, 0)
  p.dot(-14, -4, 3.5)
  p.dot(14, -4, 3.5)
  p.dot(-23, 4, 4, pink)
  p.dot(23, 4, 4, pink)
  p.oval(0, 3, 4, 3, ink, 0)
  p.line('M-8 8Q-4 14 0 9Q4 14 8 8', 2.4)
  p.path('M-16 -23L-5 -54L12 -25Z', gold, 3)
  p.dot(-5, -51, 5, white)
  p.line('M-10 -35L4 -38', 2.4)
  p.line('M35 6L24 27', 2.5)
  p.oval(24, 27, 8, 10, fur, 3)
}
export function themepark(p: Pen, t: number) {
  wheel(p, t)
  for (const sign of [-1, 1]) {
    const sway = Math.sin(2.5 * t + sign)
    const x = sign * 76 + 4 * sway,
      y = -38 + 4 * sway
    p.line(`M${sign * 57} 56Q${sign * 90} 19 ${x} ${y + 18}`, 2.5)
    p.oval(x, y, 17, 22, sign === 1 ? pink : red, 3)
    p.oval(x - 6, y - 8, 4, 6, white, 0)
    p.path(`M${x} ${y + 21}l-4 7h8Z`, gold, 2)
  }
  p.group(-34, 31 + 1.8 * Math.sin(3 * t), -0.06, () => fox(p))
  p.group(33, 30 - 1.8 * Math.sin(3 * t), 0.06, () => rabbit(p))
}
