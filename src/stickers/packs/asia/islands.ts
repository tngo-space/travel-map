import {
  place,
  pair,
  glint,
  sun,
  cloud,
  waves,
  karst,
  steps,
  arch,
  flower,
  ink,
  white,
  teal,
  sky,
  red,
  gold,
  pink,
  green,
  pine,
  sand,
  clay,
  stone,
  blue,
  wood,
  plum,
  type Pen,
} from './brush'

function supertree(p: Pen, x: number, y: number, s: number) {
  p.group(
    x,
    y,
    0,
    () => {
      p.path('M-15 0Q5 -86 -44 -111H44Q-5 -86 15 0Z', plum)
      p.path('M-7 -3L-15 -85L0 -63L15 -85L7 -3Z', green, 2.5)
      p.oval(0, -110, 45, 13, '#ec81bb')
      p.oval(0, -112, 29, 6, plum, 2.5)
      p.line('M-33 -102L-7 -82L-2 -99L9 -83L30 -102', 2.5)
    },
    s,
  )
}
export const islands = [
  place(
    'singapore',
    'Siêu cây và lan Singapore',
    [[1.31, 103.85, 21]],
    (p, t) => {
      supertree(p, -55, 53, 0.72)
      supertree(p, 55, 52, 0.78)
      supertree(p, -4, 56, 1.14)
      p.path('M-61 11Q-20 -8 56 -3L56 4Q-8 1 -61 19Z', gold, 3)
      p.path('M-84 65Q-62 33 -31 56Q-10 31 22 50Q53 32 85 65L55 75H-60Z', green)
      p.group(31, 45, 0.09 * Math.sin(2 * t), () => {
        flower(p, 0, 0, 41, '#f69ada')
        p.path('M-14 -5L0 1L14 -5L9 13L0 20L-11 11Z', '#c43580', 2.5)
        p.dot(0, 3, 5, gold)
      })
    },
    'SG',
  ),
  place(
    'kuala-lumpur',
    'Tháp đôi Kuala Lumpur',
    [
      [3.14, 101.69, 23],
      [2.746, 101.71, 7],
    ],
    (p, t) => {
      p.oval(0, 9, 73, 73, '#a9eaff')
      p.path('M-41 8H41V17H-41ZM-35 18L0 39L35 18Z', white, 3)
      pair(p, 37, 0, () => {
        p.path('M-27 68V9H-23V-26H-16V-45H-10V-60H-5L0 -89L5 -60H10V-45H16V-26H23V9H27V68Z', white)
        p.path('M-11 63V-26L0 -50L11 -26V63Z', sky, 0)
        for (let i = 0; i < 13; i++) {
          const w = i < 2 ? 12 : i < 4 ? 18 : i < 8 ? 24 : 28
          p.group(0, -51 + 9 * i, 0, () => p.line(`M-${w} 0H${w}`, 2.5))
        }
      })
      steps(p, 65, 78, stone)
      glint(p, t, 0, -45)
    },
    'MY',
  ),
  place('penang', 'Phố cổ George Town, Penang', [[5.414, 100.329, 20]], (p, t) => {
    for (const [x, y, c] of [
      [-54, 1, teal],
      [54, 1, pink],
      [0, -10, gold],
    ] as const)
      p.group(x, y, 0, () => {
        p.path('M-26 60V-39H26V60Z', c, 3.5)
        p.path('M-28 -36V-47H-20Q0 -71 20 -47H28V-36Z', white, 3)
        p.line('M-26 1H26M-26 10H26', 3)
        pair(p, 12, 0, () => p.path('M-6 -29H6V-6H-6Z', pine, 2.5))
        arch(p, 0, 60, 1, wood)
      })
    p.group(9 + 5 * Math.sin(2 * t), 56, 0, () => {
      for (const x of [-25, 25]) p.oval(x, 2, 18, 18, white, 3)
      p.line('M-25 2L-7 -19L4 2H-25M4 2L19 -18L25 2M-7 -19H20M-9 -25H-3M14 -28H23')
    })
  }),
  place('langkawi', 'Đại bàng Langkawi', [[6.35, 99.8, 29]], (p, t) => {
    sun(p, t, -2, -25, 46)
    pair(p, 0, 0, () =>
      p.group(0, 0, 0.045 * Math.sin(2 * t), () => {
        p.path('M6 6Q36 -5 85 -65L87 -37L76 -24L88 -29L81 -9L66 0L77 -1Q64 23 11 30Z', '#ac4e32')
        p.line('M71 -30L45 -11M60 -6L37 5M43 11L25 16', 3)
      }),
    )
    p.path('M-16 33L-27 65L26 65L11 31Z', clay)
    p.oval(0, 18, 25, 33, wood)
    p.path('M-22 10C-14 -4 -30 -36 2 -36Q21 -36 25 -15L12 -10L20 10L10 6L5 16L-4 9L-15 16Z', white)
    p.path('M13 -23Q37 -26 30 -7L14 -13Z', gold, 3)
    p.dot(5, -23, 4)
    waves(p, 62)
  }),
  place('malacca', 'Nhà thờ đỏ Malacca', [[2.195, 102.25, 15]], (p, t) => {
    p.path('M-80 57V-30H-16V-3H78V57Z', '#c73d36')
    p.path('M-90 -26L-52 -67L-7 -26ZM-24 -4L31 -39L88 -4Z', clay)
    p.line('M30 -53V-36M24 -48H36')
    for (const x of [-65, -36, 5, 29, 55]) p.group(x, 0, 0, () => arch(p, 0, 55, 1.02, white))
    p.group(-24, 0, 0, () => {
      p.path('M-20 68V-43H20V68Z', red)
      p.path('M-26 -41L0 -83L26 -41Z', wood)
      p.oval(0, -18, 15, 15, white, 3)
      p.line('M0 -28V-18L9 -14', 2.5)
      arch(p, 0, 67, 0.9)
    })
    flower(p, 57, 50, 30, '#ff95a7', Math.sin(t * 2) * 0.13)
  }),
  place(
    'bali',
    'Cổng đền Bali và hoa sứ',
    [
      [-8.41, 115.19, 58],
      [-8.2, 114.65, 24],
      [-8.36, 115.6, 22],
    ],
    (p, t) => {
      sun(p, t, 0, -23, 38, '#ff8c55')
      p.path('M-62 53L-14 -4L-3 1L10 -7L57 52Z', pine)
      pair(p, 0, 0, () => {
        p.path('M17 63V-84L28 -71L29 -54L41 -60L38 -37L53 -45L49 -20L65 -25L57 2H70V18L78 15L72 39H83V63Z', '#727994')
        p.line('M18 -46H30M18 -28H39M18 -9H48M18 9H58M18 27H69M18 42H77')
        p.path('M24 -66L30 -54L29 40H23Z', stone, 0)
      })
      steps(p, 56, 88, stone)
      p.path('M31 55Q41 25 80 25Q63 67 31 55Z', green, 3)
      flower(p, 22, 49, 39, white, 0.1 * Math.sin(t * 2))
    },
    'ID',
  ),
  place(
    'jakarta',
    'Đài Monas Jakarta',
    [
      [-6.2, 106.85, 24],
      [-6.126, 106.656, 6],
    ],
    (p, t) => {
      p.path('M-79 61V-12H-55V-30H-36V21H36V-4H53V-23H74V61Z', sky)
      p.line('M-66 1V28M-46 -20V0M63 -11V31', 3)
      p.path('M-14 33L-9 -47H9L14 33Z', white)
      p.path('M-18 -50H18V-42H-18ZM-65 33H65L49 51H-49Z', sand)
      p.path('M-6 -50Q-22 -60 -5 -79L-2 -69L6 -89Q24 -60 6 -50Z', gold)
      steps(p, 51, 81)
      cloud(p, t, -51, -45, 0.77)
    },
  ),
  place(
    'yogyakarta',
    'Bảo tháp Borobudur',
    [
      [-7.796, 110.369, 18],
      [-7.608, 110.204, 6],
      [-7.905, 110.057, 6],
    ],
    (p, t) => {
      sun(p, t, 34, -37, 34, '#ff965a')
      for (const [x, y, s] of [
        [0, 5, 1.1],
        [-54, 52, 0.84],
        [54, 52, 0.84],
        [0, 61, 1],
      ] as const)
        p.group(
          x,
          y,
          0,
          () => {
            p.path('M-33 0V-9H-26Q-29 -42 -12 -49V-58H-6L0 -80L6 -58H12V-49Q29 -42 26 -9H33V0Z', stone)
            p.line('M-26 -9H26M-10 -49H10', 3)
            for (const i of [-1, 0, 1])
              for (const j of [0, 1]) p.group(i * 12, -34 + j * 14, 0, () => p.path('M0 -5L4 0L0 5L-4 0Z', ink, 1.5))
          },
          s,
        )
      steps(p, 58, 89, '#717e9c')
    },
  ),
  place(
    'komodo',
    'Rồng Komodo',
    [
      [-8.56, 119.46, 30],
      [-8.49, 119.886, 13],
    ],
    (p, t) => {
      p.path('M-57 28Q-104 68 -49 76Q-11 80 27 58Q-65 79 -32 44Z', pine)
      p.path('M-67 40Q-66 -15 -7 -9L21 -43L55 -34L25 33Q-17 54 -67 40Z', '#739452')
      pair(p, 33, 31, () => p.path('M-12 0Q8 -16 14 15L26 21L17 28L9 24L2 29L-6 21Z', green, 3))
      p.path('M-6 -19Q-2 -62 38 -62Q65 -63 81 -37Q89 -12 31 -10L20 -3Z', green)
      p.oval(32, -40, 9, 9, gold, 3)
      p.dot(34, -40, 4)
      p.dot(69, -33, 3)
      p.line('M22 -22Q47 -16 81 -24', 3)
      p.group(65, -19, 0.19 * Math.sin(t * 4), () => p.path('M0 0Q17 5 21 31L16 24L12 32Q14 10 0 6Z', pink, 2.5))
      for (const x of [-41, -25, -9]) p.dot(x, 12, 4, pine)
    },
  ),
  place(
    'manila',
    'Xe jeepney Manila',
    [[14.599, 120.984, 25]],
    (p, t) => {
      p.group(0, 2 * Math.sin(t * 4), 0, () => {
        p.path('M-84 48V-37H48V-3L85 9V51Z', gold)
        p.path('M-90 -36L-80 -52H43L61 -36Z', red)
        p.path('M-83 3H42L80 23V39H-83Z', teal, 3)
        for (const x of [-68, -42, -16, 21]) p.group(x, 0, 0, () => p.path('M-10 -28H10V-5H-10Z', sky, 3))
        p.path('M-82 12L-22 26L7 10L47 28L-18 34Z', red, 2.5)
        p.path('M58 7H83V40H58Z', white, 3)
        p.line('M65 14V34M73 14V34M-91 45H90', 4)
        p.oval(51, 12, 8, 8, white, 3)
        for (const x of [-53, 32]) {
          p.oval(x, 48, 19, 19, ink)
          p.dot(x, 48, 10, white)
          p.dot(x, 48, 5, red)
        }
      })
      glint(p, t, -25, -72)
    },
    'PH',
  ),
  place(
    'boracay-palawan',
    'Thuyền buồm Boracay và Palawan',
    [
      [11.967, 121.925, 11],
      [11.679, 122.376, 6],
      [11.18, 119.39, 55],
      [9.74, 118.74, 90],
      [12, 120.2, 41],
      [10.52, 119.05, 65],
      [8.9, 117.7, 76],
    ],
    (p, t) => {
      sun(p, t, -38, -38, 29)
      karst(p, 54, 44, 0.74, pine)
      p.group(0, 4 * Math.sin(2 * t), -0.05 * Math.sin(t * 2), () => {
        p.line('M0 -80V51', 4)
        p.path('M-4 -74L-65 31L-4 21Z', blue)
        p.path('M5 -61Q44 -10 53 32L5 17Z', sky)
        p.path('M-4 -25L-47 3L-55 16L-4 0Z', white, 0)
        p.path('M-79 36Q0 46 78 32L54 56H-52Z', gold)
        p.line('M-47 47L-67 64M47 47L67 64', 4)
      })
      waves(p, 61, teal)
    },
  ),
]
