import { Pen, ink, white, pink, red, gold, teal, sky, blue, tau } from './pen'

export function sakura(p: Pen, t: number) {
  const sway = Math.sin(t * 2)
  p.group(0, 0, 0.04 * sway, () => {
    p.path(
      'M-85 76Q-48 48 -26 9L-40 -39L-18 -11Q-8 -29 0 -64L-3 -16Q31 -40 71 -44Q12 -23 -15 15Q21 11 56 29Q14 19 -27 32Q-52 68 -78 85Z',
      '#a35945',
    )
    p.path(
      'M-41 36Q-85 40 -89 5Q-53 4 -41 36ZM10 -30Q-3 -66 22 -83Q39 -58 10 -30ZM20 17Q37 -13 73 2Q54 26 20 17Z',
      teal,
    )
    p.line('M-76 14L-47 33M17 -62L11 -38M26 15L56 5', 2)
    for (const [x, y, r, angle] of [
      [-47, -25, 1, 0.2],
      [52, -48, 0.82, -0.16],
      [13, 36, 1.06, -0.45],
    ] as const) {
      p.group(
        x,
        y,
        angle,
        () => {
          for (let j = 0; j < 5; j++)
            p.group(0, 0, (tau * j) / 5, () => {
              p.path('M0 1C-13 -3 -27 -32 -7 -38L0 -31L7 -38C27 -32 13 -3 0 1Z', '#ffc4d6', 3)
              p.path('M0 1Q-15 -14 -6 -23L0 -17L6 -23Q15 -14 0 1Z', pink, 0)
              p.dot(0, -13, 2.3)
            })
          p.oval(0, 0, 7, 7, gold, 2.5)
        },
        r,
      )
    }
  })
  for (let i = 0; i < 3; i++) {
    const u = t * 1.65 + i * 0.8
    p.group(
      [78, -69, 68][i]! + 8 * Math.sin(u),
      [0, 40, 66][i]! - 12 * Math.cos(u),
      0.75 * Math.sin(u) + i,
      () => p.path('M0 10Q-15 -3 -6 -10L0 -7L5 -10Q14 0 0 10Z', pink, 2.5),
    )
  }
}

export function fuji(p: Pen, t: number) {
  p.oval(40, -39 + Math.sin(t * 2) * 3, 36, 36, red)
  p.path('M-94 48Q-42 4 -23 -39Q-3 -45 21 -39Q51 14 94 48L78 59H-74Z', blue)
  p.path('M-83 47L-28 -9L-44 35L-2 -14L-12 36L24 6L55 47Z', '#619dea', 0)
  p.path(
    'M-49 5Q-31 -19 -23 -39Q-3 -45 21 -39Q31 -19 48 3L24 -8L29 11L7 -3L-4 18L-11 -4L-33 12L-28 -6Z',
    white,
  )
  p.path('M-87 47Q-60 27 -21 45Q20 23 84 49L75 61H-72Z', teal)
  p.path('M-76 58Q-42 45 -6 57Q36 44 78 58L56 72H-52Z', sky)
  p.line('M-36 61H-14M12 65H41', 2.5)
  p.group(-51 + 6 * Math.sin(2 * t), -35, 0, () =>
    p.path('M-30 7C-42 5 -39 -8 -25 -8C-21 -31 6 -30 9 -13Q27 -17 29 -5Q44 1 31 7Z', white, 3.5),
  )
}

export function torii(p: Pen, t: number) {
  for (const x of [-50, 50]) {
    p.group(x, 0, 0, () => {
      p.path('M-10 -58H10L13 75H-13Z', red)
      p.path('M-4 -51H1V57H-4Z', '#ff9470', 0)
      p.path('M-13 55H13L15 76H-15Z', '#354760')
      p.path('M-18 73H18V83H-18Z', ink)
    })
  }
  p.path('M-10 -62H10V-27H-10Z', red)
  p.path('M-72 -66H72V-51H-72ZM-76 -30H76V-16H-76Z', red)
  p.path('M-91 -82Q0 -63 91 -82L81 -65Q0 -49 -81 -65Z', '#33465f')
  p.path('M-13 -56H13V-28H-13Z', gold, 3)
  p.path('M-7 -50H7V-34H-7Z', ink, 0)
  p.line('M-40 -14Q0 15 40 -14', 6)
  for (const x of [-26, 0, 26])
    p.group(x, x ? -5 : 1, 0.16 * Math.sin(t * 3 + x * 0.07), () => {
      p.path('M-5 0H4L2 8H7L1 22H-7L-3 12H-8Z', white, 2.5)
    })
  p.star(73, 14 + 4 * Math.sin(t * 3), 10)
  p.star(-76, 31 - 4 * Math.sin(t * 3), 8)
}

export function deer(p: Pen, t: number) {
  const sway = Math.sin(t * 2)
  p.path('M-31 38Q-18 56 -35 83Q0 96 33 83Q19 57 29 35Z', '#b96b41')
  p.path('M-17 50L-11 85L1 89L15 85L20 50Z', '#ffdfad', 0)
  p.group(0, 3, 0.095 * sway - 0.04, () => {
    for (const sign of [-1, 1])
      p.group(
        0,
        0,
        0,
        () => {
          p.path(
            'M24 -30Q38 -49 31 -75Q30 -86 39 -85Q45 -85 46 -67L57 -77Q67 -81 66 -71Q59 -58 46 -52L44 -42Q54 -49 62 -48Q71 -42 62 -36L36 -20Z',
            '#784835',
          )
          p.path('M42 -20Q72 -51 92 -35Q91 -3 51 0Z', '#c87c4d')
          p.path('M53 -15Q71 -33 83 -29Q75 -14 53 -10Z', pink, 0)
        },
        1,
        sign === -1,
      )
    p.path(
      'M-54 -4Q-53 -44 -11 -44L-17 -53Q-4 -55 4 -45L13 -51L14 -43Q54 -39 55 -3L62 21Q65 60 0 63Q-66 61 -62 19Z',
      '#d78c51',
    )
    for (const s of [-1, 1]) {
      p.dot(s * 25, -24, 4, white)
      p.dot(s * 35, -17, 3, white)
      p.oval(s * 45, 26, 10, 5, '#fa907d', 0)
      const blink = 1 - 0.96 * Math.pow(Math.max(0, Math.cos((t - 0.6) * 1.8)), 26)
      p.group(s * 38, 5, 0, () => {
        p.oval(0, 0, 16, 16 * blink, white, 3.5)
        p.oval(s * 7, s * 5 * blink, 6, 7 * blink, ink, 0)
        p.oval(s * 7 - 2, (s * 5 - 2) * blink, 1.7, 1.7 * blink, white, 0)
      })
    }
    p.oval(0, 37, 33, 26, '#ffe3b6', 3)
    p.path('M-13 22Q-9 15 10 19Q20 24 1 34Q-12 32 -13 22Z', ink, 2)
    p.dot(-6, 23, 2, white)
    p.group(9, 46, -0.32 + 0.12 * sway, () => {
      p.path('M-8 0H10V16C9 31 -9 29 -8 16Z', '#fe7589', 3)
      p.line('M1 3V13', 2)
    })
    p.line('M-15 41Q-5 50 2 42Q12 49 21 39', 3.5)
  })
}
