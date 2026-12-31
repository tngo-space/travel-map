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
  white,
  teal,
  sky,
  red,
  gold,
  green,
  sand,
  clay,
  blue,
  wood,
} from './brush'

export const south = [
  place('delhi', 'Cổng Ấn Độ Delhi', [[28.614, 77.209, 23]], (p, t) => {
    sun(p, t, 58, -45, 29, '#ff9161')
    p.path('M-63 66V-20H-53V-52H-38V-68H38V-52H53V-20H63V66Z', '#e8ad77')
    p.path('M-59 -51H59V-39H-59ZM-68 -24H68V-14H-68Z', sand)
    p.path('M-24 67V23C-24 -8 24 -8 24 23V67Z', sky)
    p.path('M-24 67V23Q-24 6 -9 2Q-16 12 -15 24V67Z', wood, 0)
    pair(p, 45, 0, () => {
      p.path('M-22 53H22V71H-22Z', clay)
      p.line('M-15 0H16M-12 9V44M11 9V44', 2.5)
    })
    p.oval(0, -32, 6, 6, clay, 2.5)
  }),
  place(
    'agra',
    'Đền Taj Mahal, Agra',
    [[27.176, 78.01, 19]],
    (p, t) => {
      p.oval(0, 0, 72, 72, '#ffc29e')
      pair(p, 71, 0, () => {
        p.path('M-10 59L-6 -36H6L10 59Z', white)
        p.line('M-10 -31H10M-10 -9H10M-11 20H11')
        dome(p, 0, -37, 0.28, white)
      })
      dome(p, 0, -9, 1.2, white)
      pair(p, 44, 0, () => dome(p, 0, 1, 0.47, white))
      p.path('M-56 57V-1H-25V-12H25V-1H56V57Z', white)
      arch(p, 0, 57, 1.36, '#7c8da8')
      pair(p, 40, 0, () => {
        arch(p, 0, 55, 0.52, sky)
        arch(p, 0, 24, 0.45, sky)
      })
      steps(p, 55, 90, white)
      glint(p, t, 45, -61)
    },
    'IN',
  ),
  place('jaipur', 'Cung điện Gió Jaipur', [[26.924, 75.827, 20]], (p, t) => {
    for (let i = -2; i <= 2; i++)
      p.group(33 * i, 0, 0, () => {
        const top = -60 + Math.abs(i) * 22
        p.path(`M-17 67V${top}H17V67Z`, '#f48774', 3)
        dome(p, 0, top, 0.47, '#ffb68b')
        for (let y = 58; y > top + 10; y -= 24)
          p.group(0, y, 0, () => {
            p.path('M-14 0H14V5H-14Z', sand, 2)
            arch(p, 0, 0, 0.42, '#853e43')
            p.line('M0 -12V-1', 1.5)
          })
      })
    steps(p, 64, 86, clay)
    glint(p, t, 59, -56)
  }),
  place('mumbai', 'Cổng Gateway of India, Mumbai', [[18.938, 72.835, 24]], (p, t) => {
    cloud(p, t, 24, -52)
    p.path('M-78 57V-17H-39V-42H39V-17H78V57Z', '#dca774')
    pair(p, 40, 0, () => {
      p.path('M-9 58V-49H9V58Z', sand)
      dome(p, 0, -49, 0.38, sand)
      arch(p, 23, 52, 0.6, teal)
      p.line('M-12 -37H12M-12 -23H12M-12 15H12', 2.5)
    })
    arch(p, 0, 56, 1.45, sky)
    p.path('M-30 -36H30V-15H-30Z', sand, 3)
    for (const x of [-20, -10, 0, 10, 20]) p.group(x, 0, 0, () => p.line('M0 -30V-22', 3))
    waves(p, 55, blue)
  }),
  place(
    'varanasi',
    'Bến sông Hằng Varanasi',
    [
      [25.317, 82.974, 19],
      [25.452, 82.863, 6],
    ],
    (p, t) => {
      sun(p, t, 47, -40, 26, '#ff7254')
      p.path('M-83 30V-23H-60V-43H-22V-14H11V-31H33V-6H65V33Z', clay)
      p.path('M-40 27V-17Q-14 -53 -13 -71Q-11 -52 12 -17V27Z', gold)
      p.line('M-13 -82V-68M-41 -15H13M-64 -9V9M-52 -9V9M24 -4V14M46 3V18')
      arch(p, -14, 27, 0.7, wood)
      for (let i = 0; i < 3; i++) p.group(-18 + i * 7, 21 + i * 9, 0, () => p.path('M-66 0H70V10H-66Z', sand, 2.8))
      waves(p, 58, sky)
      p.group(32, 48 + 3 * Math.sin(t * 2), -0.08, () => {
        p.path('M-54 -6Q0 9 56 -8L38 14H-31Z', wood)
        p.line('M5 -21L-19 26', 4)
      })
    },
  ),
  place(
    'goa',
    'Bãi biển Goa',
    [
      [15.49, 73.827, 44],
      [15.07, 74.03, 26],
    ],
    (p, t) => {
      sun(p, t, 42, -30, 34, '#ff8355')
      waves(p, 36)
      p.path('M-89 61Q-59 20 -7 43Q31 64 82 57L63 74H-63Z', sand)
      palm(p, -51, -30, 1.1, -0.18 + 0.045 * Math.sin(t * 2))
      p.group(17, 12, 0.28, () => {
        p.line('M0 -14V53', 5)
        p.path('M-55 0Q0 -66 55 0Q40 8 26 0Q0 9 -26 0Q-40 8 -55 0Z', red)
        p.path('M-26 0Q0 -64 26 0Q0 9 -26 0Z', white, 3)
      })
    },
  ),
  place(
    'kathmandu',
    'Bảo tháp Boudhanath Kathmandu',
    [[27.717, 85.324, 22]],
    (p, t) => {
      p.path('M-72 52Q-66 -12 0 -12Q66 -12 72 52Z', white)
      p.path('M-25 -9V-39H25V-9Z', sand)
      p.path('M-24 -39L0 -88L24 -39Z', gold)
      p.line('M-16 -52H16M-11 -64H11M-6 -75H6', 2.5)
      pair(p, 12, -23, () => {
        p.path('M-8 0Q-2 -6 8 -2Q1 5 -8 0Z', white, 2)
        p.dot(-1, -1, 2.7)
        p.line('M-7 -7Q1 -12 8 -7', 2)
      })
      p.line('M-2 -18Q4 -20 1 -14', 2)
      steps(p, 50, 86)
      for (const s of [-1, 1])
        p.group(
          0,
          -44,
          0,
          () => {
            p.line('M0 0Q35 55 87 58', 2.5)
            for (let i = 0; i < 5; i++)
              p.group(27 + i * 13, 32 + i * 11 - i * i * 1.15, 0.4 + 0.13 * Math.sin(3 * t + i), () => {
                p.path('M0 0H11V14H0Z', [blue, white, red, green, gold][i]!, 2)
              })
          },
          1,
          s < 0,
        )
    },
    'NP',
  ),
  place(
    'everest',
    'Đỉnh Everest',
    [
      [27.988, 86.925, 42],
      [27.687, 86.731, 8],
    ],
    (p, t) => {
      sun(p, t, -48, -36, 24, '#ff7c65')
      p.path('M-93 54L-49 -22L-33 -11L5 -83L40 -27L51 -38L92 54Z', '#6d8cbb')
      p.path('M5 -83L3 -24L-31 51L34 51L18 10L44 31L40 -27Z', blue, 0)
      p.path(
        'M-73 20L-49 -22L-33 -11L5 -83L40 -27L51 -38L78 22L52 2L43 9L24 -15L24 4L1 -29L-14 6L-21 -4L-42 17L-45 0Z',
        white,
        3,
      )
      p.path('M-93 54L-48 33L-14 55L25 29L48 44L71 35L92 54L74 69H-61Z', sky)
      cloud(p, t, 35, 51, 0.95)
    },
  ),
  place(
    'paro',
    'Tu viện Hang Hổ Bhutan',
    [
      [27.429, 89.416, 15],
      [27.472, 89.638, 14],
    ],
    (p, t) => {
      p.path('M-73 66L-81 -38L-59 -71L-37 -54L-18 -81L21 -26L9 53L-19 76Z', '#ad9286')
      p.line('M-64 -36L-59 8L-44 30M-28 -40L-38 10L-22 55M-56 11L-49 59', 3)
      for (const [x, y, s] of [
        [-22, -32, 0.8],
        [36, -7, 1],
        [2, 26, 0.82],
        [56, 43, 0.73],
      ] as const)
        p.group(
          x,
          y,
          0,
          () => {
            p.path('M-27 -14H27V17H-27Z', white, 3)
            p.path('M-35 -15L-22 -26H22L35 -15Z', gold, 3)
            p.path('M-28 -12H28V-3H-28Z', red, 2)
            p.line('M-15 2V10M0 2V10M15 2V10', 3)
          },
          s,
        )
      cloud(p, t, 27, 65, 1.2)
    },
    'BT',
  ),
]
