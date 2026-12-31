import {
  place,
  sun,
  glint,
  flower,
  steam,
  waves,
  ink,
  white,
  teal,
  sky,
  red,
  gold,
  green,
  sand,
  blue,
  wood,
} from './brush'

export const extra = [
  place('koh-samui', 'Dừa tươi Koh Samui', [[9.513, 100.013, 17]], (p, t) => {
    p.path('M-70 4L-41 -40L34 -45L70 -5L61 52L29 77H-26L-62 52Z', green)
    p.path('M-65 4L-41 20L-19 73L-56 49ZM64 -3L38 10L16 73L29 73L57 49Z', '#30996b', 0)
    p.path('M-70 4L-42 -40Q-10 -59 34 -45L70 -5L22 12L-30 14Z', white)
    p.oval(-4, -31, 26, 10, sky, 3)
    p.group(-6, -30, 0.055 * Math.sin(2 * t), () => p.path('M-5 5L-25 -41L-61 -46L-60 -56L-17 -50L6 5Z', red, 3))
    p.path('M19 -35Q17 -68 63 -73Q58 -39 19 -35Z', teal)
    flower(p, 42, -21, 35, white, 0.11 * Math.sin(3 * t))
    p.line('M-28 29L-19 50M-16 26L-11 36', 3)
  }),
  place('kobe', 'Bít tết Kobe', [[34.69, 135.195, 15]], (p, t) => {
    steam(p, t, 8, -27)
    p.oval(0, 24, 90, 48, wood)
    p.oval(0, 16, 90, 49, ink)
    p.oval(0, 15, 81, 40, '#455372', 3)
    p.path('M-67 3C-68 -39 -9 -42 51 -9C94 16 29 54 -31 41Q-70 35 -67 3Z', wood)
    p.path('M-67 0C-69 -52 -10 -49 51 -20C98 5 27 40 -32 30Q-66 25 -67 0Z', '#db754e', 3)
    p.line('M-49 -19L-16 16M-26 -27L9 15M1 -22L30 8M24 -14L42 4M-41 11L-7 -26M-14 20L19 -18M10 19L35 -9', 3)
    p.path('M-5 -4L15 -15L31 -4L12 7Z', gold, 2.5)
    p.oval(-55, 31, 13, 12, red, 3)
    p.dot(-60, 27, 3, white)
    p.path('M-55 21Q-82 9 -72 -1Q-57 1 -55 21Z', green, 3)
  }),
  place(
    'gobi',
    'Lạc đà hai bướu Gobi',
    [
      [43.57, 104.425, 70],
      [43.77, 102.3, 84],
      [44.15, 103.72, 46],
    ],
    (p, t) => {
      sun(p, t, -38, -40, 32, '#ff9953')
      p.path(
        'M-69 31Q-90 5 -65 -12Q-58 -50 -38 -34L-20 -7Q-5 -63 15 -22L25 -7Q36 -6 36 -48L31 -68L48 -58Q60 -65 79 -47Q91 -28 58 -27L54 18Q51 38 31 39L36 69H19L9 35H-34L-45 69H-62Z',
        '#dfa261',
      )
      p.path('M-45 -19L-24 -3L-2 -18L21 -3L10 25H-37Z', red, 3)
      p.path('M-29 5L-14 -4L1 6L-14 16Z', gold, 2.5)
      p.dot(55, -47, 4)
      p.dot(76, -41, 2.5)
      p.line('M59 -36Q66 -31 76 -35M-72 -4Q-91 -5 -85 21', 3)
      p.path('M-88 71Q-62 54 -8 68Q41 52 83 70L60 81H-57Z', sand)
    },
  ),
  place('pokhara', 'Thuyền hồ Phewa, Pokhara', [[28.209, 83.985, 17]], (p, t) => {
    p.path('M-91 26L-53 -20L-37 -11L-3 -77L6 -56L18 -69L49 -14L64 -23L89 24Z', blue)
    p.path('M-24 -35L-3 -77L6 -56L18 -69L41 -27L17 -39L9 -23L-5 -39Z', white, 3)
    p.path('M-89 19Q-51 0 -7 20Q38 -1 89 17V61H-89Z', teal)
    for (const [x, y, c] of [
      [-44, 28, gold],
      [24, 50, red],
    ] as const)
      p.group(x, y + 3 * Math.sin(t * 2 + x), -0.16, () => {
        p.path('M-42 -14Q0 -32 60 -13L42 4L-20 6Z', c)
        p.line('M-30 -12L46 -11M-12 -17V-11M14 -18V-11', 2.5)
      })
    waves(p, 62, sky)
  }),
  place(
    'cebu',
    'Cá nhám voi Cebu',
    [
      [10.315, 123.885, 23],
      [9.46, 123.38, 28],
      [9.94, 123.4, 31],
    ],
    (p, t) => {
      p.group(-2, 5 * Math.sin(2 * t), -0.12, () => {
        p.path(
          'M-13 -22L12 -60Q28 -59 28 -19L58 -7Q64 -31 90 -43L77 -2L89 29L57 10L3 36Q-53 55 -83 20C-105 -19 -62 -41 -13 -22Z',
          '#478eaf',
        )
        p.path('M-83 11Q-43 32 46 11Q-41 66 -83 11Z', white, 0)
        p.path('M-23 18Q-13 53 24 57L6 14Z', teal, 3)
        p.line('M-84 6Q-69 12 -56 8M-29 -9L-33 6M-20 -7L-24 8M-11 -6L-15 7')
        p.dot(-54, -3, 5)
        p.dot(-55, -4, 1.7, white)
        for (let j = 0; j < 6; j++) {
          p.dot(-52 + 16 * j, -18 + 2 * j, 3, white)
          p.dot(-45 + 16 * j, -11 + 3 * j, 2, white)
        }
      })
      p.oval(-50, -49, 8, 8, sky, 3)
      p.oval(-33, -65, 5, 5, sky, 2)
      glint(p, t, 51, 45, sky)
    },
  ),
]
