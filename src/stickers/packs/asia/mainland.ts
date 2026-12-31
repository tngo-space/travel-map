import {
  place,
  pair,
  glint,
  sun,
  cloud,
  waves,
  stupa,
  steps,
  arch,
  dome,
  flower,
  white,
  teal,
  sky,
  red,
  gold,
  green,
  pine,
  sand,
  clay,
  stone,
  wood,
} from './brush'

export const mainland = [
  place(
    'siem-reap',
    'Angkor Wat, Siem Reap',
    [
      [13.36, 103.86, 17],
      [13.37, 104.224, 6],
    ],
    (p, t) => {
      sun(p, t, -4, -8, 62, '#ff9c5d')
      for (const [x, y, s] of [
        [-60, 39, 0.79],
        [60, 39, 0.79],
        [-33, 19, 0.86],
        [33, 19, 0.86],
        [0, 17, 1.16],
      ] as const)
        p.group(
          x,
          y,
          0,
          () => {
            p.path(
              'M-24 0V-22H-19L-22 -35H-16L-18 -48H-12L-13 -60L-7 -57L-6 -70L0 -84L6 -70L7 -57L13 -60L12 -48H18L16 -35H22L19 -22H24V0Z',
              '#a77355',
              3,
            )
            p.line('M0 -63V-10M-16 -35H16M-12 -48H12M-19 -22H19', 2.4)
          },
          s,
        )
      p.path('M-86 58V30H-67L-56 20L-45 30H-24L0 3L24 30H45L56 20L67 30H86V58Z', sand)
      for (const x of [-60, -32, 0, 32, 60]) arch(p, x, 58, x === 0 ? 0.9 : 0.47, wood)
      waves(p, 61, teal)
    },
    'KH',
  ),
  place(
    'phnom-penh',
    'Hoàng cung Phnom Penh',
    [
      [11.56, 104.93, 18],
      [11.36, 104.921, 6],
    ],
    (p, t) => {
      stupa(p, 0, 17, 1.08)
      p.path('M-66 56V6H66V56Z', white)
      for (const x of [-52, -30, -9, 9, 30, 52]) p.group(x, 0, 0, () => p.path('M-4 7H4V56H-4Z', gold, 2.5))
      p.path('M-89 14L-65 -20H65L89 14Z', red)
      p.path('M-78 0L-58 -32H58L78 0Z', green)
      p.path('M-49 22L0 -47L49 22L34 16L0 -21L-34 16Z', gold)
      p.path('M-26 14L0 -19L26 14Z', red, 3)
      p.line('M-81 8L-90 -9M81 8L90 -9M-68 -18L-76 -41M68 -18L76 -41')
      steps(p, 55, 84, sand)
      glint(p, t, 37, -62)
    },
  ),
  place(
    'luang-prabang',
    'Chùa Xieng Thong, Luang Prabang',
    [[19.884, 102.135, 15]],
    (p, t) => {
      p.path('M-54 59V11H54V59Z', '#ac3636')
      p.path('M-85 56Q-26 22 0 -60Q26 22 85 56L57 56L0 -16L-57 56Z', pine)
      for (const i of [0, 1, 2])
        p.group(
          0,
          -15 * i,
          0,
          () => {
            p.path('M-82 39Q-23 2 0 -56Q23 2 82 39L62 40Q28 17 0 -21Q-28 17 -62 40Z', i % 2 ? gold : teal, 3.5)
          },
          1 - i * 0.13,
        )
      p.path('M-48 44L0 -23L48 44L28 34L0 1L-28 34Z', gold)
      p.path('M-12 61V23H12V61Z', gold, 3)
      steps(p, 59, 73, clay)
      flower(p, 55, 43, 30, white, 0.13 * Math.sin(t * 2))
    },
    'LA',
  ),
  place('vientiane', 'Khải hoàn môn Patuxai', [[17.975, 102.63, 17]], (p, t) => {
    cloud(p, t, -48, -44, 0.85)
    p.path('M-68 65V-15H68V65Z', sand)
    p.path('M-75 -21H75V-5H-75ZM-74 2H74V12H-74Z', white)
    for (const x of [-50, -27, 27, 50]) stupa(p, x, -20, 0.37, clay)
    stupa(p, 0, -19, 0.69, clay)
    arch(p, 0, 65, 1.48, sky)
    pair(p, 49, 0, () => {
      p.path('M-9 63V16H9V63Z', white, 3)
      p.line('M0 23V53', 2.5)
      p.path('M-17 62H17V73H-17Z', stone, 3)
    })
  }),
  place(
    'yangon',
    'Chùa Shwedagon Yangon',
    [[16.84, 96.17, 21]],
    (p, t) => {
      p.oval(0, 5, 75, 75, '#deb9ef')
      stupa(p, 0, 56, 1.45)
      p.path('M-40 31Q-12 11 -14 -12H14Q12 11 40 31Z', '#ffda56', 3)
      p.line('M-20 7H20M-26 19H26M-15 -20H15M-9 -40H9')
      pair(p, 59, 57, () => stupa(p, 0, 0, 0.76))
      pair(p, 35, 65, () => stupa(p, 0, 0, 0.51, '#ffe599'))
      steps(p, 60, 90, gold)
      glint(p, t, 40, -54, white)
      glint(p, t + 1, -54, -29)
    },
    'MM',
  ),
  place('bagan', 'Khinh khí cầu Bagan', [[21.171, 94.858, 18]], (p, t) => {
    sun(p, t, -48, -21, 30, '#ffb663')
    for (const [x, y, s] of [
      [-47, 55, 0.68],
      [56, 64, 0.5],
      [-7, 67, 1.04],
    ] as const)
      p.group(
        x,
        y,
        0,
        () => {
          p.path('M-38 0V-24H-30V-40H30V-24H38V0Z', clay)
          stupa(p, 0, -39, 0.74, clay)
          arch(p, 0, 0, 0.74, wood)
        },
        s,
      )
    p.group(44, -54 + 5 * Math.sin(t * 2), 0, () => {
      p.path('M-10 24H10L7 40H-7Z', sand, 3)
      p.path('M-12 25C-81 -52 81 -52 12 25Z', red)
      p.path('M-6 24C-34 -45 34 -45 6 24Z', gold, 3)
    })
    p.path('M-89 60Q-53 48 -22 64Q10 52 83 64L66 76H-69Z', pine)
  }),
  place(
    'brunei',
    'Thánh đường Omar Ali Saifuddien',
    [[4.89, 114.942, 23]],
    (p, t) => {
      p.path('M-68 56V-42H-48V56Z', white)
      dome(p, -58, -41, 0.45)
      p.line('M-73 -38H-43M-73 -22H-43M-71 -9H-45', 3.5)
      dome(p, 11, -5, 1.29)
      p.path('M-34 54V-6H58V54Z', white)
      p.path('M-49 56V11H73V56Z', white)
      for (const x of [-34, -12, 11, 34, 56]) arch(p, x, 55, x === 11 ? 0.98 : 0.67, teal)
      p.line('M-30 1H52M-47 17H-10M31 17H70', 2.5)
      waves(p, 57)
      glint(p, t, 65, -47)
    },
    'BN',
  ),
]
