import {
  place,
  pair,
  glint,
  sun,
  waves,
  roof,
  flower,
  steam,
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
  wood,
} from './brush'
export const japan = [
  place(
    'hokkaido',
    'Cua tuyết Hokkaido',
    [
      [43.062, 141.355, 36],
      [42.775, 141.69, 7],
      [43.77, 142.36, 80],
      [41.77, 140.73, 45],
      [42.99, 144.38, 80],
      [43.8, 144.5, 55],
    ],
    (p, t) => {
      pair(p, 0, 0, () => {
        for (let j = 0; j < 3; j++) p.group(0, 0, j * 0.34, () => p.path('M38 3L72 -8L91 17L69 4L40 18Z', '#ff8a52', 3))
        p.group(58, -24, 0.13 * Math.sin(3 * t), () => {
          p.path('M-26 30Q-30 8 -10 0C-44 -42 -20 -58 5 -53L-4 -27L21 -44Q41 -6 5 8L-5 31Z', red)
          p.oval(-18, -33, 4, 8, white, 0)
        })
      })
      p.oval(0, 13, 52, 39, red)
      p.path('M-40 25Q0 36 40 25Q10 71 -40 25Z', sand, 0)
      for (const x of [-19, 19]) {
        p.oval(x, -15, 12, 13, white, 3)
        p.dot(x, -13, 6)
      }
      p.line('M-9 10Q0 22 9 10')
      glint(p, t, 0, -60, sky)
    },
  ),
  place(
    'okinawa',
    'Rùa biển Okinawa',
    [
      [26.47, 127.89, 62],
      [24.34, 124.16, 35],
      [24.8, 125.28, 32],
    ],
    (p, t) => {
      p.group(-7, 3, -0.38, () => {
        pair(p, 0, 0, () => {
          p.group(29, 0, 0.16 * Math.sin(2 * t), () => p.path('M0 -26Q53 -49 50 17Q21 -7 4 7Z', teal))
          p.path('M11 29Q42 30 38 61L8 49Z', teal)
        })
        p.oval(0, -50, 24, 31, green)
        for (const x of [-13, 13]) {
          p.dot(x, -56, 5)
          p.dot(x - 1, -58, 1.8, white)
        }
        p.oval(0, 9, 46, 54, sand)
        p.oval(0, 9, 40, 47, pine, 3)
        p.line('M-28 -24L-16 -5L-40 8M28 -24L16 -5L40 8M0 31V54M0 -38V-15')
        p.path('M0 -15L18 -4V19L0 31L-18 19V-4Z', green, 3)
      })
      p.oval(32, -53 - 5 * Math.sin(t * 2), 8, 8, sky, 3)
      p.oval(57, -71, 5, 5, sky, 2)
    },
  ),
  place(
    'miyajima',
    'Cổng nổi Miyajima',
    [
      [34.385, 132.455, 17],
      [34.297, 132.319, 6],
      [34.436, 132.919, 6],
    ],
    (p, t) => {
      sun(p, t, 22, 1, 48, '#ffb174')
      p.path('M-91 44L-63 9L-20 31L33 14L67 -3L90 44Z', pine)
      pair(p, 44, 0, () => {
        p.path('M-9 -47H9L12 59H-12Z', red)
        p.path('M-25 11H28V20H-25ZM-22 20H-15V61H-22ZM17 20H24V61H17Z', red, 3)
      })
      p.path('M-71 -48H71V-35H-71ZM-66 -19H66V-7H-66ZM-8 -38H8V-16H-8Z', red)
      p.path('M-89 -66Q0 -51 89 -66L81 -49Q0 -39 -81 -49Z', ink)
      waves(p, 46, teal)
      p.line('M-52 75H-21M19 75H50', 4)
    },
  ),
  place('fukuoka', 'Ramen Hakata', [[33.59, 130.402, 22]], (p, t) => {
    steam(p, t, -30, -33)
    p.path('M-80 3Q-71 57 -26 66V75H26V66Q71 57 80 3Z', red)
    p.oval(0, 1, 80, 34, white)
    p.oval(0, 3, 72, 27, sand, 3)
    p.path('M-56 39Q0 64 56 39L46 51Q0 68 -46 51Z', white, 0)
    p.oval(-42, 0, 20, 16, white, 3)
    p.dot(-42, 0, 10, '#ff942f')
    for (const x of [-10, 0, 10, 20])
      p.group(x, 0, 0, () => p.path('M-1 11C15 -15 -12 -25 5 -51H11C-4 -25 23 -10 5 15Z', gold, 2.5))
    p.line('M-14 -47L80 -79M-12 -40L84 -63', 5)
    p.oval(47, 8, 16, 12, clay, 3)
    p.line('M39 9Q46 1 54 9', 2)
  }),
  place(
    'nagoya',
    'Thành Nagoya và cá vàng',
    [
      [35.182, 136.907, 22],
      [34.858, 136.805, 6],
    ],
    (p, t) => {
      p.path('M-80 71L-57 32H57L80 71Z', stone)
      p.line('M-62 55H64M-23 55V71M12 55V71M39 39V55', 2.5)
      for (let i = 0; i < 4; i++)
        p.group(
          0,
          26 - 24 * i,
          0,
          () => {
            p.path('M-57 0H57V25H-57Z', white, 3)
            for (const x of [-37, -20, 0, 20, 37]) p.group(x, 0, 0, () => p.line('M0 13V19', 4))
            roof(p, 0, -5, 76, teal)
          },
          1 - i * 0.14,
        )
      pair(p, 22, -57, () => p.path('M-6 3Q-24 -7 0 -17L-4 -27L11 -22Q5 -13 11 -3L4 4Z', gold, 3))
      glint(p, t, 62, -54)
    },
  ),
  place(
    'kanazawa',
    'Đèn đá vườn Kenrokuen',
    [
      [36.562, 136.656, 18],
      [36.393, 136.407, 6],
    ],
    (p, t) => {
      p.path('M-83 39Q-74 -8 -46 11L-57 -44L-41 -45L-28 16L36 52H-79Z', wood)
      p.path('M-87 -31Q-92 -54 -67 -55Q-61 -85 -29 -71Q-7 -78 5 -53Q26 -35 0 -24Z', pine)
      p.group(19, 0, 0, () => {
        p.path('M-38 54L-29 2H30L46 66H30L13 20H-13L-24 54Z', stone)
        p.path('M-48 0H48V12H-48ZM-22 -34H22V0H-22Z', white)
        p.oval(0, -17, 11, 11, gold, 3)
        p.path('M-52 -31Q-19 -40 -8 -54H8Q21 -38 52 -31L42 -23H-42Z', stone)
        p.oval(0, -57, 9, 9, stone)
      })
      waves(p, 58)
      flower(p, -48, 35, 24, pink, 0.14 * Math.sin(2 * t))
    },
  ),
  place(
    'shirakawa-go',
    'Nhà tuyết Shirakawa-go',
    [
      [36.141, 137.252, 18],
      [36.26, 136.906, 9],
    ],
    (p, t) => {
      p.path('M-77 66V28L-10 -73H18L77 28V66Z', wood)
      p.path('M-62 56V10H48V56Z', sand)
      p.path('M-87 26L-16 -78Q0 -85 22 -77L87 24Q85 44 62 31L-10 -53L-70 34Q-89 43 -87 26Z', white)
      p.path('M-23 -8L-9 -31L6 -8Z', gold, 3)
      p.line('M-60 29H49M-37 13V55M-11 13V55M14 13V55M40 13V55')
      p.path('M-88 60Q-52 42 -10 56Q30 42 84 57L72 73H-67Z', white)
      for (const x of [-65, 58, 78]) p.oval(x, -47 + 10 * Math.sin(t * 2 + x), 5, 5, sky, 2.5)
    },
  ),
  place(
    'nagano',
    'Khỉ tắm suối nóng Nagano',
    [
      [36.648, 138.194, 19],
      [36.732, 138.462, 6],
      [36.166, 137.923, 6],
    ],
    (p, t) => {
      steam(p, t, -17, -44)
      for (const x of [-49, 49]) p.oval(x, 1, 18, 18, pink)
      p.oval(0, -2, 57, 54, '#b78460')
      p.path('M0 -23C-34 -54 -55 -1 -26 12Q-23 41 0 39Q28 41 26 12C55 -1 34 -54 0 -23Z', '#ff9c90', 3)
      pair(p, 19, -2, () => p.line('M-8 -2Q0 6 8 -2'))
      p.dot(-4, 12, 2.5)
      p.dot(4, 12, 2.5)
      p.path('M-27 -44L-20 -63L21 -61L32 -45Q12 -34 -27 -44Z', white)
      for (const x of [-64, 63]) p.oval(x, 45, 24, 20, stone)
      waves(p, 37)
      waves(p, 62, teal)
    },
  ),
  place('nikko', 'Cầu đỏ Shinkyo', [[36.753, 139.6, 14]], (p, t) => {
    p.path('M-88 47L-61 -20L-47 -2L-3 -68L46 -12L61 -30L90 48Z', pine)
    for (const [x, y] of [
      [-61, -29],
      [-38, -36],
      [51, -41],
      [70, -17],
    ] as const)
      p.oval(x, y, 19, 22, x < 0 ? gold : red, 3)
    p.path('M-82 49Q0 -12 82 49V63Q0 5 -82 63Z', red)
    p.path('M-87 23Q0 -34 87 23V32Q0 -24 -87 32Z', red, 3)
    for (const x of [-73, -48, -24, 0, 24, 48, 73])
      p.group(x, (x * x) / 260, 0, () => {
        p.line('M0 -9V22', 4)
        p.dot(0, -10, 4, gold)
      })
    waves(p, 56)
    p.group(-18 + 7 * Math.sin(2 * t), -37, Math.sin(t * 2), () =>
      p.path('M0 -12L6 -3L13 -5L5 6L0 12L-11 0L-5 -2Z', red, 2.5),
    )
  }),
  place(
    'daruma',
    'Daruma Nhật Bản',
    [],
    (p, t) => {
      p.group(0, 0, 0.075 * Math.sin(2 * t), () => {
        p.path('M-75 30Q-63 -81 0 -81Q63 -81 75 30Q84 81 0 81Q-84 81 -75 30Z', '#ed4141')
        p.oval(0, -14, 59, 50, white)
        pair(p, 24, -20, () => {
          p.oval(0, 0, 17, 18, white, 3)
          p.dot(-2, 1, 10)
          p.dot(1, -3, 3, white)
          p.path('M-18 -17Q-2 -38 18 -21Q5 -23 -18 -12Z', ink, 2)
          p.path('M-21 28Q-8 14 9 28L22 21Q15 42 -21 28Z', ink, 2)
          p.path('M10 56L21 44L19 68L8 78Z', gold, 2.5)
        })
        p.oval(0, 1, 8, 5, red, 2.5)
        p.path('M-18 52L0 40L18 52L0 70Z', gold, 3)
      })
    },
    'JP',
  ),
]
