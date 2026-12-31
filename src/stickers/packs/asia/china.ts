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
  roof,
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
  blue,
  wood,
  type Pen,
} from './brush'

function lantern(p: Pen, x: number, y: number, t: number, s = 1) {
  p.group(
    x,
    y,
    0.12 * Math.sin(2 * t + x),
    () => {
      p.line('M0 -38V43', 3)
      p.path('M-13 -28H13V28H-13Z', gold, 3)
      p.oval(0, 0, 27, 23, red)
      p.oval(0, 0, 14, 23, '#ff7448', 2.5)
      p.line('M0 -22V22', 2)
      p.path('M0 32L-6 48H6Z', gold, 2)
    },
    s,
  )
}
function junkSail(p: Pen, x: number, y: number, s: number) {
  p.group(
    x,
    y,
    0,
    () => {
      p.line('M0 -99V14', 4)
      p.path('M-12 -95Q22 -84 36 -57L31 -47L40 -28L36 -20L40 -4L-25 0L-22 -26L-29 -40L-20 -51L-25 -71Z', red)
      p.line('M-24 -69L35 -57M-27 -40L32 -46M-22 -26L38 -28M-10 -93L-4 -2', 2.8)
    },
    s,
  )
}
export const china = [
  place(
    'beijing',
    'Điện Thái Hòa Bắc Kinh',
    [
      [39.904, 116.407, 24],
      [40.077, 116.597, 6],
      [39.501, 116.414, 7],
    ],
    (p, t) => {
      p.path('M-68 47V-18H-53V-41H53V-18H68V47Z', '#ba3c36')
      for (const x of [-56, -36, -15, 15, 36, 56]) p.group(x, 0, 0, () => p.path('M-4 4H4V46H-4Z', red, 3))
      roof(p, 0, -42, 77, gold)
      roof(p, 0, -9, 92, gold)
      p.path('M-14 -4H14V9H-14Z', teal, 2.5)
      p.path('M-8 44V23H8V44Z', gold, 3)
      steps(p, 44, 90)
      p.path('M-15 45H15L29 73H-29Z', stone, 3)
      p.line('M-14 54H14M-19 63H19', 2.5)
      glint(p, t, 60, -66)
    },
    'CN',
  ),
  place(
    'great-wall',
    'Vạn Lý Trường Thành',
    [
      [40.355, 116.006, 6],
      [40.432, 116.565, 6],
      [40.676, 117.245, 6],
    ],
    (p, t) => {
      sun(p, t, -49, -36, 26, red)
      p.path('M-93 40L-66 -8L-47 4L-13 -40L9 -13L40 -38L89 20L79 61L-68 68Z', green)
      p.path('M-77 59Q-14 10 23 32Q65 47 82 8L78 61L-57 73Z', pine)
      p.path('M-69 59Q-71 12 -6 13Q42 14 25 -33H54Q73 32 1 36Q-32 39 -28 70Z', sand)
      p.line('M-50 62Q-55 25 1 25Q55 23 39 -31', 3)
      for (const [x, y, s] of [
        [36, -22, 0.74],
        [-49, 67, 1],
      ] as const)
        p.group(
          x,
          y,
          0,
          () => {
            p.path('M-34 0L-27 -47H-33V-65H-19V-56H-7V-65H7V-56H19V-65H33V-47H27L34 0Z', '#b6ac9c')
            p.line('M-28 -47H28M-18 -37V-31M0 -37V-31M18 -37V-31', 3)
            arch(p, 0, 0, 0.58)
          },
          s,
        )
    },
  ),
  place(
    'shanghai',
    'Tháp Minh Châu Thượng Hải',
    [
      [31.23, 121.47, 21],
      [31.143, 121.805, 7],
    ],
    (p, t) => {
      p.path('M-79 57V-9H-58V-26H-40V55M7 57V-26H28L37 -63L63 -69L69 58Z', sky)
      p.path('M39 55L42 -49L58 -54L62 55Z', blue, 3)
      p.path('M-8 51V-6H13V-31H25V-6H33V51Z', stone)
      p.line('M-69 1V36M-52 -8V15M50 -36V27M19 -17V14', 3)
      p.path('M-53 58L-30 0V-53H-20V0L1 58H-12L-25 23L-39 58Z', white)
      p.line('M-25 -90V-51', 4)
      for (const [y, r] of [
        [-51, 14],
        [3, 23],
      ] as const) {
        p.oval(-25, y, r, r, pink)
        p.oval(-25, y, r, 5, '#ce4269', 2.4)
        p.dot(-30, y - r * 0.56, 3, white)
      }
      waves(p, 54)
      glint(p, t, 2, -65)
    },
  ),
  place(
    'hangzhou',
    'Tháp Lôi Phong và sen Tây Hồ',
    [
      [30.274, 120.155, 20],
      [30.236, 120.429, 6],
    ],
    (p, t) => {
      sun(p, t, 39, -26, 30, '#ffaf83')
      p.path('M-83 55Q-62 6 -27 25Q32 6 86 55Z', pine)
      p.group(-24, 0, 0, () => {
        p.line('M0 -83V-58', 4)
        for (let i = 0; i < 5; i++)
          p.group(
            0,
            -50 + i * 20,
            0,
            () => {
              p.path('M-27 0H27V23H-27Z', clay, 3)
              p.line('M-15 10V16M0 10V16M15 10V16')
              roof(p, 0, 0, 36, wood)
            },
            0.9 + i * 0.08,
          )
      })
      waves(p, 54)
      p.oval(46, 58, 41, 12, teal)
      for (const i of [-2, 2, -1, 1, 0])
        p.group(43, 52, i * 0.62, () => p.path('M0 0Q-23 -14 0 -43Q23 -14 0 0Z', i === 0 ? '#ffd5e8' : pink, 3))
    },
  ),
  place(
    'xian',
    'Binh mã dũng Tây An',
    [
      [34.341, 108.94, 22],
      [34.385, 109.274, 5],
      [34.442, 108.762, 6],
    ],
    (p, t) => {
      const earth = '#c88860'
      p.path('M-70 75L-64 32L-27 11V-10H27V11L64 32L70 75Z', earth)
      p.path('M-32 14L0 34L32 14L46 22L26 43H-26L-46 22Z', sand)
      p.path('M-40 -43Q-47 -16 -34 -18L-30 2L-9 18H10L30 2L34 -18Q47 -16 40 -43Z', '#dfa77c')
      p.path('M-40 -31Q-54 -75 -13 -68L-20 -83Q-5 -92 9 -82L8 -68Q44 -72 40 -31L29 -48H-28Z', wood)
      p.line('M-32 -55H32M-24 -35L-9 -32M24 -35L9 -32M-21 -27H-12M21 -27H12M0 -28L-5 -15H5')
      p.path('M-19 -4L0 -11L19 -4L0 -6ZM-10 5H10L6 19H-6Z', wood, 2)
      p.path('M-44 38H44V78H-44Z', wood, 3)
      p.line('M-44 58H44M-23 38V78M0 38V78M23 38V78', 2.5)
      for (const x of [-33, -12, 12, 33]) for (const y of [47, 67]) p.dot(x, y, 2.7, sand)
      glint(p, t, 60, -42)
    },
  ),
  place(
    'chengdu',
    'Gấu trúc Thành Đô',
    [
      [30.573, 104.066, 25],
      [30.313, 104.441, 7],
    ],
    (p, t) => {
      p.group(45, 18, 0.12 + 0.06 * Math.sin(2 * t), () => {
        p.path('M-6 66V-88H6V66Z', green)
        p.line('M-7 -54H7M-7 -16H7M-7 22H7')
        p.path(
          'M5 -45Q32 -83 36 -66Q32 -52 5 -45ZM-5 -58Q-32 -60 -36 -85Q-17 -83 -5 -58ZM5 -5Q29 -46 35 -23Q31 -9 5 -5Z',
          teal,
          3,
        )
      })
      p.oval(-15, 38, 50, 43, ink)
      p.oval(-15, 48, 32, 30, white, 0)
      p.oval(35, 34, 28, 15, ink)
      p.group(-16, -16, -0.08, () => {
        for (const x of [-39, 39]) p.oval(x, -36, 21, 20, ink)
        p.oval(0, 0, 61, 50, white)
        pair(p, 25, 0, () => {
          p.oval(0, 0, 14, 19, ink, 0)
          p.dot(-4, -5, 5, white)
          p.oval(15, 18, 8, 4, pink, 0)
        })
        p.oval(0, 15, 8, 5, ink, 0)
        p.line('M-10 23Q0 34 10 23')
      })
    },
  ),
  place('chongqing', 'Lẩu cay Trùng Khánh', [[29.563, 106.552, 24]], (p, t) => {
    steam(p, t, -17, -38)
    p.line('M31 -11L78 -78M47 -7L90 -66', 6)
    pair(p, 73, 16, () => p.oval(0, 0, 17, 15, gold))
    p.path('M-77 -1Q-70 71 -29 73H29Q70 71 77 -1Z', clay)
    p.oval(0, 0, 77, 34, gold)
    p.oval(0, 0, 69, 27, red, 3)
    for (const x of [-32, 32]) p.group(x, -14, 0, () => p.path('M-4 -8L11 0L3 12L-12 8Z', sand, 2))
    p.line('M-55 -16L-31 22M-18 -26L-9 26M18 -26L9 26M55 -16L31 22M-66 -7Q0 2 66 -7M-61 11Q0 20 61 11', 2.5)
    p.path('M-40 39Q0 69 42 31Q25 75 -35 58Z', '#be212e', 3)
    p.line('M-41 38L-49 29', 4)
  }),
  place(
    'guilin',
    'Bè tre Quế Lâm',
    [
      [25.274, 110.29, 21],
      [25.22, 110.04, 6],
      [24.78, 110.49, 22],
    ],
    (p, t) => {
      sun(p, t, -32, -43, 23, '#ff8756')
      karst(p, 12, 43, 1.22)
      karst(p, -52, 49, 0.79, teal)
      karst(p, 61, 52, 0.84, green)
      waves(p, 49)
      p.group(0, 4 * Math.sin(t * 2), 0, () => {
        p.path('M-71 43L62 43L79 35L68 58H-58Z', sand)
        p.line('M-59 51H65M-32 41V57M30 42V56M-43 14V40M9 14V40')
        p.path('M-54 18Q-30 -22 20 18Z', gold)
        p.path('M23 29Q43 21 42 9Q42 -6 60 6L49 11Q50 43 23 29Z', ink, 3)
        p.dot(48, 6, 2, white)
        p.line('M38 32V42')
      })
    },
  ),
  place(
    'zhangjiajie',
    'Cột đá Trương Gia Giới',
    [
      [29.117, 110.479, 19],
      [29.345, 110.55, 20],
    ],
    (p, t) => {
      for (const [x, y, w] of [
        [-51, -23, 24],
        [5, -69, 22],
        [57, -39, 19],
        [-14, 7, 23],
      ] as const)
        p.group(
          x,
          y,
          0,
          () => {
            const h = 64 - y
            p.path(`M-21 0H21L16 27L20 41L15 ${h - 10}L24 ${h}H-24L-14 40Z`, '#d89c70')
            p.line(`M-10 11L-6 ${h - 15}M8 7L5 ${h - 23}`, 2.5)
            p.path('M-25 2Q-29 -11 -14 -9Q-6 -26 7 -12Q28 -15 25 0L8 5Z', pine, 3)
          },
          w / 22,
        )
      cloud(p, t, 39, 8, 1.22)
      cloud(p, t + 1, -45, 46, 0.85)
    },
  ),
  place(
    'lijiang',
    'Phố cổ Lệ Giang',
    [
      [26.872, 100.23, 16],
      [26.677, 100.245, 5],
    ],
    (p, t) => {
      p.path('M-89 14L-16 -76L1 -48L18 -67L85 13Z', sky)
      p.path('M-49 -35L-16 -76L1 -48L18 -67L48 -28L16 -39L8 -22L-18 -43L-27 -30Z', white, 3)
      p.path('M-81 54V0H-7V54Z', sand)
      roof(p, -43, -6, 49, ink)
      p.line('M-66 6V52M-43 6V54M-20 6V52M-80 27H-7')
      waves(p, 55)
      p.group(31, 23, t * 0.24, () => {
        p.oval(0, 0, 51, 51, wood)
        p.oval(0, 0, 42, 42, sand)
        for (let i = 0; i < 12; i++) p.group(0, 0, (i * Math.PI) / 6, () => p.line('M0 0V-49', 3))
        p.oval(0, 0, 9, 9, clay)
      })
      lantern(p, -57, 21, t, 0.5)
    },
  ),
  place(
    'harbin',
    'Lâu đài băng Cáp Nhĩ Tân',
    [
      [45.756, 126.642, 25],
      [45.623, 126.25, 6],
    ],
    (p, t) => {
      pair(p, 50, 0, () => {
        p.path('M-18 57V-10H18V57Z', sky)
        p.path('M-24 -10L0 -59L24 -10Z', '#ac9bff')
        p.line('M-6 3V18M7 3V18')
      })
      p.path('M-25 48V-31H25V48Z', '#95d2ff')
      p.path('M-32 -29L0 -86L32 -29Z', teal)
      p.path('M-6 -44L0 -72L10 -37Z', white, 0)
      p.path('M-82 68V26H-64V37H-47V26H-29V36H-16V23H16V36H29V26H47V37H64V26H82V68Z', sky)
      arch(p, 0, 69, 0.86, blue)
      p.oval(0, -5, 12, 12, white)
      glint(p, t, 70, -64)
      glint(p, t + 1, -71, -20, white)
    },
  ),
  place(
    'guangzhou',
    'Điểm tâm Quảng Châu',
    [
      [23.129, 113.264, 21],
      [23.392, 113.299, 7],
    ],
    (p, t) => {
      steam(p, t, 0, -38)
      p.path('M-79 -6V43C-76 86 76 86 79 43V-6Z', '#e7944f')
      p.oval(0, -6, 79, 37, sand)
      p.oval(0, -6, 69, 27, wood, 3)
      for (const [x, y] of [
        [-31, -16],
        [28, -17],
        [2, 6],
      ] as const)
        p.group(x, y, 0, () => {
          p.path('M-23 -16Q-11 -32 0 -23Q17 -31 25 -14L21 9Q0 21 -21 9Z', '#ffd765', 3)
          p.oval(0, -14, 23, 10, '#ffae81', 2.5)
          p.dot(-4, -15, 5, red)
          p.dot(5, -14, 4, red)
          p.line('M-12 -3L-9 8M12 -3L10 8', 2)
        })
      p.path('M-77 6Q0 53 77 6V24Q0 69 -77 24Z', sand, 3)
      p.line('M-75 42Q0 78 75 42M-38 39V53M33 39V55', 2.5)
    },
  ),
  place(
    'hong-kong',
    'Thuyền buồm đỏ Hồng Kông',
    [
      [22.32, 114.17, 21],
      [22.312, 113.915, 6],
    ],
    (p, t) => {
      p.path('M-82 37V-23H-68V-5H-48V28H36V-29H51V-46H65V-7H82V37Z', sky)
      p.group(0, 3 * Math.sin(2 * t), -0.035 * Math.sin(t * 2), () => {
        junkSail(p, -47, 28, 0.63)
        junkSail(p, 1, 24, 1.12)
        junkSail(p, 47, 27, 0.62)
        p.path('M-89 21Q-28 38 90 17L70 50L-58 58Z', wood)
        p.line('M-71 33Q-10 48 76 30', 3)
        for (const x of [-40, -16, 8, 32, 56]) p.dot(x, 42, 3, gold)
      })
      waves(p, 54, teal)
    },
    'HK',
  ),
  place(
    'macau',
    'Tàn tích São Paulo và bánh trứng Macau',
    [[22.194, 113.544, 8]],
    (p, t) => {
      p.group(-13, 0, 0, () => {
        p.path('M-68 60V-9L-47 -22V-46L-21 -53L0 -76L21 -53L47 -46V-22L68 -9V60Z', '#e4bc97')
        p.line('M0 -87V-73M-6 -82H6M-43 -44H43M-51 -18H51M-68 5H68M-68 20H68')
        for (const x of [-33, 0, 33]) arch(p, x, 2, 0.39, wood)
        for (const x of [-49, -25, 25, 49]) p.group(x, 0, 0, () => p.line('M0 9V57', 5))
        for (const x of [-35, 0, 35]) arch(p, x, 59, 0.8)
        p.oval(0, -31, 8, 8, sky, 3)
        pair(p, 27, -30, () => p.oval(0, 0, 5, 9, wood, 2))
        steps(p, 59, 77, sand)
      })
      p.group(51, 43 + 3 * Math.sin(2 * t), -0.22, () => {
        p.path('M-38 -4L-29 19Q-2 38 29 19L38 -4Z', clay)
        p.oval(0, -5, 38, 22, sand)
        p.oval(0, -5, 30, 15, gold, 2)
        p.dot(-12, -9, 5, wood)
        p.dot(11, -3, 6, clay)
        p.dot(-2, 2, 3, wood)
      })
    },
    'MO',
  ),
  place(
    'taipei',
    'Tháp Đài Bắc và trà sữa',
    [
      [25.034, 121.565, 19],
      [25.078, 121.233, 7],
    ],
    (p, t) => {
      p.group(-24, 0, 0, () => {
        p.line('M0 -89V-58', 5)
        p.path('M-33 69L-23 27H23L33 69Z', pine)
        for (let i = 0; i < 8; i++)
          p.group(
            0,
            36 - i * 14,
            0,
            () => {
              p.path('M-22 0L-30 -15H30L22 0Z', teal, 3)
              p.line('M-11 -11V-4M0 -11V-4M11 -11V-4', 2)
            },
            1 - i * 0.049,
          )
      })
      p.group(48, 31, 0.13, () => {
        p.line('M-6 0L5 -75', 9)
        p.path('M-35 -26H35L26 46H-26Z', '#e4a96d')
        p.path('M-39 -27Q0 -64 39 -27V-21H-39Z', white)
        for (let i = 0; i < 7; i++) p.dot(-17 + (i % 4) * 11 + (i > 3 ? 5 : 0), 34 - 13 * Math.floor(i / 4), 5)
        p.path('M-27 -15H-20L-17 13H-24Z', white, 0)
      })
      glint(p, t, -72, 5)
    },
    'TW',
  ),
  place('jiufen', 'Đèn lồng Cửu Phần', [[25.109, 121.845, 5]], (p, t) => {
    p.path('M-76 63V-38H64V63Z', wood)
    for (const y of [-43, 2, 43]) {
      roof(p, -5, y, 81, pine)
      for (const x of [-61, -19, 23, 51]) p.group(x, y, 0, () => p.path('M-7 14H7V30H-7Z', gold, 2.5))
    }
    p.line('M-88 -80Q-12 -28 88 -71', 5)
    lantern(p, -51, -27, t, 0.94)
    lantern(p, 4, 2, t, 1.43)
    lantern(p, 63, -22, t, 0.9)
  }),
]
