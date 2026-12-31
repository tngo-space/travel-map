import {
  place,
  pair,
  glint,
  sun,
  cloud,
  waves,
  steps,
  arch,
  dome,
  palm,
  ink,
  white,
  teal,
  red,
  gold,
  green,
  pine,
  sand,
  clay,
  stone,
  blue,
  wood,
} from './brush'

export const central = [
  place(
    'sigiriya',
    'Đá Sư Tử Sigiriya',
    [
      [7.957, 80.76, 22],
      [6.927, 79.861, 22],
      [7.181, 79.884, 7],
    ],
    (p, t) => {
      sun(p, t, -48, -37, 32, '#ffb759')
      p.path('M-69 45L-62 -9L-48 -41L-13 -57L49 -51L64 -24L61 16L76 55Z', '#b75c3e')
      p.path('M-58 43L-54 -6L-41 -37L-19 -49L-32 -2L-23 -13L-13 -46L42 -43L20 -20L13 35L-15 27L-25 43Z', '#ed9458', 0)
      p.line('M-47 -6L-35 -31M-9 -15L-3 -34M38 -22L32 12M49 -7L43 26', 2.5)
      p.path('M-52 -41L-17 -61L-16 -69H17V-62H39L53 -48L-14 -53Z', green, 3)
      p.path('M-87 58Q-93 36 -63 33Q-48 13 -18 36Q4 20 25 37Q50 7 68 34Q94 31 87 64L64 73H-66Z', pine)
      palm(p, -66, 12, 0.65, -0.05)
    },
    'LK',
  ),
  place(
    'maldives',
    'Nhà trên biển và cá đuối Maldives',
    [
      [4.176, 73.51, 65],
      [-0.69, 73.154, 34],
      [5.15, 73.1, 55],
      [2.92, 72.9, 75],
    ],
    (p, t) => {
      sun(p, t, 48, -41, 26)
      p.path('M-74 -16H27V22H-74Z', sand)
      p.path('M-89 -13L-39 -65H-9L43 -13Z', clay)
      p.line('M-68 -24L-40 -54M-42 -23L-31 -44M-23 -24L-20 -51M-4 -36L9 -22', 3)
      p.path('M-39 22V-6H-13V22Z', pine, 3)
      p.line('M-82 21H69M-71 21V45M-17 21V45M22 21V45M59 21V45', 5)
      waves(p, 38, teal)
      p.group(22, 55 + 4 * Math.sin(2 * t), -0.13, () => {
        p.path(
          'M-8 11Q-38 9 -55 -21Q-27 -13 -13 -23L-9 -32L-2 -22H6L12 -31L14 -20Q30 -9 55 -20Q40 7 8 11L0 17Z',
          blue,
          3,
        )
        p.line('M0 13Q-10 33 -34 28', 3)
        p.dot(-9, -10, 3, white)
        p.dot(9, -10, 3, white)
      })
    },
    'MV',
  ),
  place(
    'dhaka',
    'Xe kéo Dhaka',
    [[23.81, 90.413, 22]],
    (p, t) => {
      p.path('M-70 28L-81 -32Q-75 -65 -34 -69Q-4 -70 10 -36L-15 -31L-16 15Z', green)
      p.path('M-77 -36Q-34 -55 -18 -32L-22 3H-67Z', red)
      p.path('M-65 -16Q-44 -39 -28 -14L-48 -1Z', gold, 3)
      p.line('M-73 -41L-40 -65L-21 -41M-24 -36L-21 -53M-51 -43L-44 -9', 2.5)
      p.path('M-67 0H-7L-1 12H-16L-9 32H-55Z', teal)
      for (const x of [-49, 55])
        p.group(x, 44, 0.38 * Math.sin(2 * t), () => {
          p.oval(0, 0, 30, 30, white)
          for (let i = 0; i < 6; i++) p.group(0, 0, (i * Math.PI) / 6, () => p.line('M0 -28V28', 2))
          p.dot(0, 0, 6, red)
        })
      p.line('M-49 44L-3 13L11 44H-49M11 44L42 7L55 44M41 6L35 -10H50M-6 2H9', 5)
      glint(p, t, 47, -45)
    },
    'BD',
  ),
  place(
    'lahore',
    'Thánh đường Badshahi Lahore',
    [[31.55, 74.344, 23]],
    (p, t) => {
      sun(p, t, 31, -29, 34, '#ff9959')
      pair(p, 72, 0, () => {
        p.path('M-10 64L-7 -49H7L10 64Z', clay)
        p.line('M-10 -40H10M-10 -14H10M-10 15H10M-10 39H10')
        dome(p, 0, -51, 0.36, white)
      })
      for (const x of [-39, 39, 0]) dome(p, x, x === 0 ? -17 : 0, x === 0 ? 1.02 : 0.66, white)
      p.path('M-62 61V-1H-23V-24H23V-1H62V61Z', clay)
      arch(p, 0, 61, 1.58, white)
      arch(p, 0, 61, 1.28, wood)
      for (const x of [-49, -32, 32, 49]) {
        arch(p, x, 58, 0.49, white)
        arch(p, x, 28, 0.42, white)
      }
      steps(p, 60, 87, sand)
    },
    'PK',
  ),
  place(
    'lhasa',
    'Cung điện Potala Lhasa',
    [
      [29.652, 91.172, 21],
      [29.298, 90.912, 7],
    ],
    (p, t) => {
      sun(p, t, -54, -47, 24)
      p.path('M-89 66L-62 -8L-23 -23L34 -6L82 28L90 66Z', stone)
      for (const [x, y, w, c] of [
        [-40, 17, 34, white],
        [48, 13, 28, white],
        [3, -19, 42, '#ae3936'],
        [10, 35, 46, white],
      ] as const)
        p.group(x, y, 0, () => {
          p.path(`M-${w + 4} 27L-${w} -23H${w}L${w + 4} 27Z`, c, 3.5)
          p.path(`M-${w + 3} -28H${w + 3}V-19H-${w + 3}Z`, wood, 3)
          for (let a = -w + 10; a < w; a += 13) p.group(a, 0, 0, () => p.line('M0 -10V-4M0 8V15', 3.5))
        })
      for (const x of [-26, 0, 26]) p.group(x, -50, 0, () => p.path('M-13 3L0 -14L13 3Z', gold, 3))
      p.path('M-87 68Q-41 42 0 64Q39 48 89 67L74 76H-71Z', pine)
    },
  ),
  place(
    'ulaanbaatar',
    'Lều du mục và ngựa Mông Cổ',
    [
      [47.919, 106.918, 25],
      [47.647, 106.82, 7],
    ],
    (p, t) => {
      cloud(p, t, -35, -54)
      p.path('M-91 62V-6L-43 -37H-15L32 -6V62Z', white)
      p.path('M-91 -8H32V4H-91ZM-91 46H32V59H-91Z', blue, 3)
      p.line('M-55 -10L-39 -35M-11 -10L-18 -35M-42 -35H-12', 3)
      p.path('M-48 57V13H-13V57Z', clay)
      p.path('M-43 35L-30 19L-18 35L-30 49Z', gold, 2)
      p.path('M24 64Q-1 10 34 -23L37 -61L61 -43Q90 -51 91 23L81 64Z', wood)
      p.path('M8 26L27 -30L19 -57L44 -40Q63 -46 68 -30Q74 -8 52 6L51 59H30L33 23Q12 47 8 26Z', '#da8757')
      p.oval(21, 22, 16, 12, sand, 3)
      p.dot(15, 21, 3)
      p.dot(40, -15, 5)
      p.path('M26 -31Q56 -60 71 -26L57 -29L50 -20L44 -30Z', ink, 3)
      p.line('M17 4L37 13L62 -1', 4)
    },
    'MN',
  ),
  place(
    'samarkand',
    'Quảng trường Registan Samarkand',
    [[39.654, 66.975, 21]],
    (p, t) => {
      pair(p, 51, 0, () => dome(p, 0, 1, 0.79, teal))
      p.path('M-78 66V-4H78V66Z', sand)
      pair(p, 72, 0, () => {
        p.path('M-9 67L-6 -52H6L9 67Z', teal)
        p.path('M-11 -57H11V-43H-11Z', gold, 3)
        p.line('M-7 -28H7M-7 -10H7M-7 12H7M-8 35H8', 2.5)
        arch(p, -22, 62, 0.59, blue)
        arch(p, -22, 26, 0.55, blue)
      })
      p.path('M-37 67V-56H37V67Z', blue)
      p.path('M-29 65V-46H29V65Z', teal, 3)
      arch(p, 0, 66, 1.71, sand)
      arch(p, 0, 66, 1.42, ink)
      p.path('M0 -41L11 -31L0 -20L-11 -31Z', gold, 2.5)
      glint(p, t, 17, -77)
    },
    'UZ',
  ),
  place(
    'almaty',
    'Táo Almaty và núi Thiên Sơn',
    [[43.239, 76.945, 24]],
    (p, t) => {
      p.path('M-92 33L-47 -47L-26 -23L8 -73L39 -21L55 -34L92 38L55 54H-53Z', blue)
      p.path(
        'M-71 -5L-47 -47L-26 -23L8 -73L39 -21L55 -34L78 10L55 -6L38 9L11 -29L-2 -15L-9 -24L-28 5L-45 -16Z',
        white,
        3,
      )
      p.path('M-90 45Q-44 13 4 49Q42 19 88 41L60 65H-58Z', green)
      p.group(-4, 38, 0.07 * Math.sin(t * 2), () => {
        p.path('M0 -28C-51 -54 -69 4 -33 36Q-22 46 0 40Q26 50 40 27C65 -17 36 -46 0 -28Z', red)
        p.line('M0 -24Q-1 -46 -14 -53', 6)
        p.path('M0 -32Q6 -63 39 -56Q31 -31 0 -32Z', green, 3)
        p.oval(-28, -11, 6, 11, white, 0)
      })
    },
    'KZ',
  ),
]
