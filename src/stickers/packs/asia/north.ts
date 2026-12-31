import {
  place,
  pair,
  glint,
  sun,
  waves,
  karst,
  stupa,
  steps,
  arch,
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
  type Pen,
} from './brush'

// Taegeukgi in a 3:2 field. The bars are perpendicular to the diagonals.
function flag(p: Pen) {
  p.path('M-48 -32H48V32H-48Z', '#fff', 3)
  const angle = Math.atan2(2, 3)
  p.group(0, 0, angle, () => {
    p.dot(0, 0, 16, '#0047a0')
    p.path('M-16 0A16 16 0 0 1 16 0A8 8 0 0 0 0 0A8 8 0 0 1 -16 0Z', '#cd2e3a', 0)
  })
  for (const [x, y, bits] of [
    [-1, -1, 0],
    [1, -1, 5],
    [-1, 1, 2],
    [1, 1, 7],
  ] as const) {
    p.group(0, 0, x * y * angle, () => {
      for (let j = 0; j < 3; j++)
        p.group(x * (25.33 + 4 * j), 0, 0, () => {
          p.path(
            bits & (1 << j) ? 'M-1.33 -8H1.33V-.7H-1.33ZM-1.33 .7H1.33V8H-1.33Z' : 'M-1.33 -8H1.33V8H-1.33Z',
            '#000',
            0,
          )
        })
    })
  }
}
export const north = [
  place(
    'bangkok',
    'Tháp vàng Bangkok',
    [
      [13.756, 100.502, 24],
      [13.681, 100.747, 6],
    ],
    (p, t) => {
      sun(p, t, 46, -36, 26, '#ff9270')
      pair(p, 54, 60, () => stupa(p, 0, 0, 1.02))
      p.path('M-42 59V32H-34V14H-27L-20 -34L-11 -48L-6 -63H6L11 -48L20 -34L27 14H34V32H42V59Z', gold)
      p.line('M0 -88V-63M-10 -50H10M-19 -33H19M-22 -16H22M-25 0H25M-29 14H29M-35 32H35')
      p.path('M-10 57V19L0 -15L10 19V57Z', white, 3)
      steps(p, 57, 86, sand)
      glint(p, t, -47, -56)
    },
    'TH',
  ),
  place('chiang-mai', 'Đèn trời Chiang Mai', [[18.79, 98.985, 20]], (p, t) => {
    for (const [x, y, s, a] of [
      [-54, 31, 0.7, -0.26],
      [59, 16, 0.69, 0.22],
      [1, -20, 1.18, 0.06],
    ] as const)
      p.group(
        x,
        y + 6 * Math.sin(2 * t + x),
        a + 0.05 * Math.sin(t * 2),
        () => {
          p.path('M-31 -35Q0 -50 31 -35Q39 -4 23 40H-23Q-39 -4 -31 -35Z', '#ff873f')
          p.path('M-19 -33Q-22 -4 -11 37H10Q22 -4 18 -33Z', gold, 0)
          p.oval(0, 39, 23, 7, clay, 3)
          p.path('M-8 37Q-13 27 2 12Q1 24 8 29Q12 40 -8 37Z', white, 2.5)
        },
        s,
      )
    glint(p, t, -66, -42)
    glint(p, t, 53, -59, white)
    glint(p, t, 7, 63)
  }),
  place(
    'phuket-krabi',
    'Thuyền đuôi dài Phuket và Krabi',
    [
      [7.98, 98.34, 32],
      [8.07, 98.907, 25],
      [7.74, 98.78, 12],
    ],
    (p, t) => {
      sun(p, t, 0, -41)
      karst(p, 35, 40, 1.15)
      karst(p, -32, 44, 0.85, green)
      p.group(0, 4 * Math.sin(t * 2), 0, () => {
        p.path('M-78 27Q35 43 62 10L71 -20L81 -22L73 37Q48 67 -56 60Z', clay)
        p.path('M-49 32V13H19V32Z', sky, 3)
        p.path('M-58 16L-46 4H15L31 16Z', red, 3)
        p.path('M64 0L79 -3L77 8L58 24L53 18Z', gold, 3)
        p.line('M-86 52L-59 25M-56 43Q37 56 68 27', 3)
      })
      waves(p, 56)
    },
  ),
  place(
    'pattaya',
    'Dù kéo Pattaya',
    [
      [12.927, 100.882, 20],
      [12.68, 101.005, 6],
    ],
    (p, t) => {
      p.group(-17, -35 + 4 * Math.sin(2 * t), 0.15, () => {
        for (let i = 0; i < 10; i++)
          p.group(0, 0, (i * Math.PI) / 5, () =>
            p.path('M0 0L-16 -49Q0 -62 16 -49Z', [red, gold, teal, white, blue][i % 5]!, 3),
          )
        p.oval(0, 0, 12, 12, sky)
        p.line('M-43 30L0 76L44 30M0 12V70', 2.5)
        p.dot(0, 68, 6)
        p.line('M0 73V84L9 88M-9 69L0 76L10 69', 5)
      })
      p.line('M-27 48L41 61', 2.5)
      p.path('M20 53H49L41 37H58L74 51L92 46L78 68H30Z', red)
      waves(p, 68)
    },
  ),
  place('ayutthaya', 'Tháp gạch Ayutthaya', [[14.353, 100.569, 14]], (p, t) => {
    sun(p, t, -37, -32, 36, '#ff9470')
    pair(p, 56, 56, () => stupa(p, 0, 0, 0.96, clay))
    p.path('M-39 57V39H-31V8L-24 -3L-21 -42L-10 -67L0 -79L10 -67L21 -42L24 -3L31 8V39H39V57Z', clay)
    p.line('M-9 -62H9M-16 -48H16M-21 -33H21M-22 -17H22M-25 -2H25M-28 10H28')
    arch(p, 0, 57, 1.12, wood)
    steps(p, 56, 88, '#e99c67')
    p.line('M-22 66H-5M24 66H38M-53 57V66M55 67V75', 2)
  }),
  place('chiang-rai', 'Chùa Trắng Chiang Rai', [[19.91, 99.83, 19]], (p, t) => {
    p.oval(0, 0, 75, 75, sky)
    pair(p, 61, 58, () => stupa(p, 0, 0, 0.88, white))
    p.path('M-46 59V6H46V59Z', white)
    for (const i of [0, 1, 2])
      p.group(
        0,
        -26 + i * 21,
        0,
        () => {
          p.path('M-59 -23Q-50 21 -7 -35L0 -60L7 -35Q50 21 59 -23L53 7L36 15L0 -15L-36 15L-53 7Z', white, 3)
        },
        0.7 + i * 0.16,
      )
    arch(p, 0, 60, 1.15, blue)
    steps(p, 58, 87)
    pair(p, 39, 55, () => p.path('M0 0L-5 -14L4 -30L10 -14L6 0Z', sky, 2.5))
    glint(p, t, 50, -54, white)
    glint(p, t + 1, -55, -42, white)
  }),
  place(
    'seoul',
    'Tháp Namsan và cờ Hàn Quốc',
    [
      [37.5665, 126.978, 21],
      [37.469, 126.451, 7],
    ],
    (p, t) => {
      p.path('M-44 55L-39 -39H-26L-21 55Z', white)
      p.line('M-33 -89V-44', 5)
      p.path('M-37 -78H-29V-52H-37Z', red, 2.5)
      p.path('M-51 -45H-15V-26L-25 -17H-41L-51 -26Z', sky)
      p.line('M-51 -38H-15M-51 -27H-15M-47 -15H-19', 3)
      p.line('M-7 -41V57', 5)
      p.group(41, -8, 0.045 * Math.sin(t * 3), () => flag(p))
      p.path('M-89 58Q-53 11 -15 37Q12 60 43 45Q70 34 89 64L55 77H-55Z', green)
      p.path('M-74 68Q-39 44 0 62Q39 80 75 56L84 64L54 74H-53Z', pine, 0)
      glint(p, t, 29, -67)
    },
    'KR',
  ),
  place('busan', 'Làng sắc màu Gamcheon', [[35.179, 129.076, 21]], (p, t) => {
    sun(p, t, 47, -45, 22)
    p.path('M-88 42L-48 -63L-7 -74L31 -21L79 40Z', pine)
    for (const [x, y, c] of [
      [-23, -41, pink],
      [-55, -14, sky],
      [9, -9, gold],
      [51, 15, teal],
      [-22, 18, white],
      [-60, 45, red],
      [18, 49, blue],
      [63, 52, pink],
    ] as const)
      p.group(x, y, 0, () => {
        p.path('M-21 10V-19H21V15H-21Z', c, 3.5)
        p.path('M-26 -17L-11 -28H13L27 -17Z', white, 3)
        p.line('M-12 -7V0M0 -7V0M11 -7V12', 4)
      })
    waves(p, 57, sky)
  }),
  place('jeju', 'Ông đá và quýt Jeju', [[33.38, 126.55, 49]], (p, t) => {
    p.path('M-65 71L-59 27Q-58 9 -43 6L-51 -39H21L16 6Q34 11 36 71Z', stone)
    p.path('M-68 -35Q-67 -51 -55 -55Q-49 -82 -14 -82Q21 -82 27 -55Q39 -51 39 -35Z', '#657997')
    p.line('M-52 -51H24M-41 4H11M-30 15H-3', 3)
    for (const x of [-34, 5]) {
      p.oval(x, -19, 12, 9, white, 3)
      p.dot(x, -19, 4)
    }
    p.path('M-20 -26L-27 -1Q-16 7 -2 -1L-9 -26Z', stone, 3)
    p.line('M-55 36L-25 46V62L-54 54M-42 42L-44 55M-34 46L-36 58')
    p.group(49, 42 + 3 * Math.sin(t * 2), 0, () => {
      p.oval(0, 0, 35, 32, '#ff9228')
      p.path('M-4 -29Q-14 -55 27 -53Q26 -28 -4 -29Z', green)
      p.oval(-14, -13, 8, 4, white, 0)
      p.dot(12, 12, 2, clay)
      p.dot(20, 4, 2, clay)
    })
  }),
  place('gyeongju', 'Đài thiên văn Cheomseongdae', [[35.856, 129.225, 15]], (p, t) => {
    sun(p, t, 49, -49, 20, '#ff9877')
    p.path('M-90 65Q-66 -17 -6 36Q53 -21 91 65Z', green)
    p.path('M-45 59Q-19 5 -26 -63H26Q19 5 45 59Z', sand)
    p.path('M-31 -60V-74H31V-60ZM-49 58H49V71H-49Z', stone)
    for (let j = 0; j < 7; j++)
      p.group(0, -49 + j * 16, 0, () => {
        const w = 23 + Math.max(0, j - 2) ** 2 * 0.86
        p.line(`M-${w} 0H${w}M${j % 2 ? -10 : 10} 0V14`, 2.5)
      })
    p.path('M-10 -24H10V-3H-10Z', ink)
    glint(p, t, -61, -23)
  }),
]
