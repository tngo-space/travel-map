import type { StickerDef } from '../types'

import { type Pen, blue, gold, ink, pink, red, sky, tau, teal, white } from '../pen'

const sand = '#ffd58c',
  clay = '#dc7851',
  mint = '#8ee4bd',
  plum = '#8558ad'
const stone = '#9fb3cc',
  cocoa = '#99533c',
  leaf = '#6ebd52',
  ice = '#d9f6ff'
type Spot = [number, number, number]
function destination(
  id: string,
  label: string,
  country: string,
  points: Spot[],
  art: (tools: ReturnType<typeof brush>) => void,
): StickerDef {
  return {
    id,
    label,
    ...(country ? { country } : {}),
    spots: points.map(([lat, lng, km]) => ({ lat, lng, km })),
    draw(p, t) {
      art(brush(p, t))
    },
  }
}

function brush(p: Pen, t: number) {
  const a = Math.sin(2 * t),
    path = p.path.bind(p),
    line = p.line.bind(p),
    oval = p.oval.bind(p)
  const dot = p.dot.bind(p),
    group = p.group.bind(p)
  const star = (x: number, y: number, r = 10, c = gold) => p.star(x, y, r + 1.8 * a, c)
  const rect = (x: number, y: number, w: number, h: number, c: string, s = 3) =>
    path(`M${x} ${y}h${w}v${h}h${-w}Z`, c, s)
  const row = (x: number, n: number, gap: number, fn: (x: number, i: number) => void) => {
    for (let i = 0; i < n; i++) fn(x + i * gap, i)
  }
  function arches(x: number, y: number, n: number, gap: number, h: number, c = ink) {
    row(x, n, gap, (u) => group(u, y, 0, () => path(`M-5 0v-${h - 6}q5 -11 10 0V0Z`, c, 2), gap / 16))
  }
  function sun(x: number, y: number, r = 24, c = gold) {
    oval(x, y + a * 2, r, r, c)
    group(x, y + a * 2, 0, () => path('M-16 -2Q-14 -16 0 -16Q-10 -11 -11 -2Z', white, 0), r / 22)
  }
  function sea(y = 54, c = sky) {
    group(0, y, 0, () => {
      path('M-87 0Q-65 -10 -43 0T0 0T43 0T87 0L70 17Q28 29 -11 20T-70 17Z', c)
      group(5 * a, 0, 0, () => line('M-59 9h19M-15 10h27M34 13h14', 2.5))
    })
  }
  function palm(x: number, y: number, s = 1, angle = 0) {
    group(
      x,
      y,
      angle,
      () => {
        path('M-8 0Q11 -47 0 -89Q19 -60 6 0Z', clay)
        line('M0 -25l8 -3M4 -46l7 -3', 2)
        group(
          2,
          -83,
          0.055 * a,
          () =>
            path(
              'M0 0Q-29 -20 -46 7L-25 1L-27 7L-7 4Q-33 13 -28 35L-11 17V23L2 6Q4 29 27 34L20 18L26 19L10 4L40 12Q36 -13 9 -5Q20 -21 36 -21Q9 -33 2 -11Q-8 -37 -32 -27Z',
              teal,
            ),
          0.95,
        )
        dot(0, -78, 5, cocoa)
      },
      s,
    )
  }
  function peak(x = 0, y = 0, s = 1, c = blue) {
    group(
      x,
      y,
      0,
      () => {
        path('M-87 53L-37 -17L-26 -13L6 -70L29 -48L37 -20L48 -23L88 53Z', c)
        path('M7 -63L-16 43L7 23L19 48L72 50Z', ink, 0)
        path(
          'M-37 -17L-26 -13L6 -70L29 -48L37 -20L48 -23L59 -5L30 -12L23 -3L11 -25L-5 -10L-8 -23L-31 -4Z',
          white,
          3,
        )
      },
      s,
    )
  }
  function pine(x: number, y: number, s = 1, c = teal) {
    group(x, y, 0, () => path('M0 -60L-13 -33H-8L-19 -15H-12L-23 0H23L12 -15H19L8 -33H13Z', c), s)
  }
  function spire(x: number, y: number, s = 1, c = clay, wall = white) {
    group(
      x,
      y,
      0,
      () => {
        rect(-13, -64, 26, 64, wall)
        path('M-18 -62L0 -109L18 -62Z', c)
        path('M0 -103L4 -67H13Z', ink, 0)
        arches(0, -36, 1, 20, 16)
        line('M-13 -28H13M0 -17v7')
      },
      s,
    )
  }
  function dome(x: number, y: number, s = 1, c = teal, wall = white) {
    group(
      x,
      y,
      0,
      () => {
        rect(-29, -38, 58, 38, wall)
        path('M-33 -37Q-32 -62 0 -78Q32 -62 33 -37Z', c)
        path('M-24 -43Q-20 -61 -5 -68Q-16 -56 -17 -43Z', white, 0)
        line('M0 -79v-9M-32 -33H32')
        arches(-17, -6, 3, 17, 19)
      },
      s,
    )
  }
  function house(x: number, y: number, s: number, c: string, roof = red) {
    group(
      x,
      y,
      0,
      () => {
        path('M-19 0V-57L0 -77L19 -57V0Z', c)
        path('M-24 -55L0 -83L24 -55L20 -50L0 -72L-20 -50Z', roof, 3)
        for (const u of [-12, 3]) for (const v of [-47, -31]) rect(u, v, 9, 11, ice, 2)
        rect(-5, -14, 10, 14, ink, 2)
        dot(0, -59, 4)
      },
      s,
    )
  }
  function clock(x: number, y: number, r: number) {
    oval(x, y, r, r, white, 3)
    group(x, y, 0, () => line('M0 -11V0L8 4'), r / 16)
  }
  function flower(x: number, y: number, s = 1, c = pink) {
    group(
      x,
      y,
      0.08 * a,
      () => {
        for (let i = 0; i < 5; i++)
          group(0, 0, (i * tau) / 5, () => path('M0 3C-39 -16 -12 -45 0 -33C20 -44 32 -13 0 3Z', c, 3))
        oval(0, 0, 9, 9, gold, 3)
        line('M2 0L19 -16')
        dot(19, -16, 5, gold)
      },
      s,
    )
  }
  function bird(x: number, y: number, s = 1) {
    group(
      x,
      y,
      0.045 * a,
      () => {
        path('M-22 2Q-52 15 -46 37L-18 23M19 3Q49 20 43 36L15 18', ink)
        oval(-14, 48, 15, 7, gold)
        oval(14, 48, 15, 7, gold)
        path('M-31 21Q-31 -49 0 -49Q31 -49 31 21Q31 49 0 49Q-31 49 -31 21Z', ink)
        path('M0 -22C25 -49 26 -11 19 -7C39 52 -39 52 -19 -7C-26 -11 -25 -49 0 -22Z', white, 0)
        dot(-11, -15, 4)
        dot(11, -15, 4)
        path('M-9 -6Q0 -14 9 -6L0 2Z', gold, 2)
      },
      s,
    )
  }
  function tram(c: string, s = 1) {
    group(
      0,
      2,
      0,
      () => {
        line('M0 -48L-21 -68L0 -85L21 -68L0 -48M-41 -85H42')
        rect(-39, 48, 78, 20, ink)
        path('M-49 44V-37Q-49 -54 -31 -54H31Q49 -54 49 -37V44Q0 61 -49 44Z', c)
        rect(-51, -42, 102, 10, white)
        row(-40, 3, 28, (x) => rect(x, -25, 24, 33, ice))
        path('M-36 3L-21 -20H-32L-38 -10ZM20 3L35 -20H25L19 -10Z', sky, 0)
        line('M-48 16H48M-32 70L-47 84M32 70L47 84')
        oval(0, 32, 11, 11, white)
        dot(-33, 31, 5)
        dot(33, 31, 5)
      },
      s,
    )
  }
  return {
    path,
    line,
    oval,
    dot,
    group,
    star,
    rect,
    row,
    arches,
    sun,
    sea,
    palm,
    peak,
    pine,
    spire,
    dome,
    house,
    clock,
    flower,
    bird,
    tram,
    a,
  }
}

export const world: StickerDef[] = [
  destination(
    'giza',
    'Kim tự tháp Giza',
    'EG',
    [
      [29.979, 31.134, 12],
      [30.044, 31.236, 20],
      [30.12, 31.406, 5],
      [30.11, 30.895, 5],
    ],
    ({ sun, path, line, dot }) => {
      sun(41, -45, 31, red)
      path('M-94 38L-29 -71L35 38Z', sand)
      path('M-29 -71L-17 38H35Z', clay)
      line('M-60 -6h14M-76 22h21M-43 -26h9')
      path('M-16 35L39 -32L89 35Z', gold)
      path('M39 -32L47 34H89Z', clay)
      path('M-92 39Q-34 28 25 39L92 36L72 62Q-12 82 -80 57Z', gold)
      path(
        'M-75 46Q-73 11 -45 17L-24 -4L-31 -27L-8 -42L16 -22L7 12L23 33L55 37Q65 47 54 48H22L36 55H-73Z',
        sand,
      )
      path('M-31 -27L-8 -42L16 -22L8 9L-5 0L-18 12L-30 4Z', blue)
      path('M-20 -22H3L4 -6L-7 4L-18 1Z', sand, 3)
      line('M-15 -14h3M-4 -14h2M-11 -4h7M-16 21L-11 40L11 45M-49 40h20M25 41h18')
      dot(-10, -29, 4, gold)
    },
  ),
  destination('luxor', 'Đền Luxor', '', [[25.7, 32.64, 16]], ({ sun, path, line, rect, row }) => {
    sun(19, -37, 35)
    path('M-89 57L-76 -29H-14L-9 57ZM9 57L14 -29H76L89 57Z', clay)
    rect(-21, -4, 42, 60, sand)
    rect(-11, 10, 22, 46, ink)
    row(-60, 2, 108, (x) => {
      rect(x, -18, 12, 61, gold)
      line(`M${x - 9} -8h30`)
    })
    path('M-45 68L-38 -68L-29 -91L-19 -68L-12 68Z', sand)
    path('M-29 -91L-19 -68L-12 68H-29Z', gold, 3)
    line('M-38 -68H-19M-85 59H85M-60 70H54')
  }),
  destination(
    'dubai',
    'Tháp Burj Khalifa',
    'AE',
    [
      [25.197, 55.274, 24],
      [24.897, 55.161, 6],
    ],
    ({ sun, path, line, star }) => {
      sun(33, -19, 41, gold)
      path('M-49 55V9H-39V-17H-31V-41H-23V-62H-16L-12 -95L-7 -49H0V-23H9V3H19V29H30V55Z', sky)
      path('M-13 -65L-3 46H-21Z', blue, 0)
      line('M-31 -40V36M0 -22V37M-38 9h12M-22 -24h11M1 6h17')
      path('M-90 50Q-58 17 1 43Q53 65 89 38L81 62Q17 92 -72 69Z', gold)
      path('M-78 67Q4 67 43 28Q66 10 91 32Q64 25 45 55Q26 83 -47 78Z', clay)
      star(49, -65)
      star(-58, -27, 7)
    },
  ),
  destination(
    'abu-dhabi',
    'Thánh đường Sheikh Zayed',
    '',
    [
      [24.45, 54.38, 23],
      [24.43, 54.65, 6],
    ],
    ({ dome, spire, sea, sun, line }) => {
      sun(-32, -40, 31, sand)
      for (const x of [-71, 71]) spire(x, 54, 1.3, white)
      dome(0, 37, 1.37, white, ice)
      for (const x of [-40, 40]) dome(x, 53, 0.85, white)
      dome(0, 54, 0.7, gold)
      line('M-85 50H85')
      sea()
    },
  ),
  destination(
    'doha',
    'Thuyền buồm Doha',
    'QA',
    [[25.286, 51.535, 19]],
    ({ rect, path, line, sea, sun, a, group }) => {
      sun(-32, -35, 30)
      rect(25, -21, 24, 63, sand)
      rect(47, -43, 24, 85, clay)
      path('M46 -43L71 -55L77 -34L49 -26Z', sand)
      line('M55 -13h8M57 -8h6M30 -8h10')
      group(-12, 0, 0.035 * a, () => {
        path('M-72 24Q-21 39 79 9L53 47H-50Z', cocoa)
        path('M-60 32Q0 47 69 19L58 34Q-2 53 -51 41Z', gold, 2)
        path('M-8 -71L-63 15Q-24 2 2 18ZM3 -48L12 17L57 5Z', white)
        line('M-11 -81L7 29M-15 -66L-67 16')
      })
      sea(48, teal)
    },
  ),
  destination(
    'petra',
    'Kho bạc Petra',
    'JO',
    [
      [30.329, 35.444, 6],
      [31.723, 35.993, 6],
    ],
    ({ path, rect, row, oval, line, star }) => {
      path('M-90 67L-84 -49L-66 -76L-35 -58L-9 -85L22 -71L49 -81L80 -54L91 67Z', clay)
      path('M-77 -45L-72 0L-80 23M65 -52L69 -16L77 8', sand, 3)
      rect(-54, -33, 108, 95, cocoa)
      path('M-64 -28L-21 -53L-32 -24ZM64 -28L21 -53L32 -24Z', sand)
      oval(0, -43, 14, 9, sand)
      line('M0 -54v-12')
      row(-53, 6, 19, (x) => rect(x, -24, 10, 27, sand))
      rect(-62, 0, 124, 10, sand)
      path('M-56 11L0 -8L56 11Z', sand)
      rect(-12, 21, 24, 43, ink)
      row(-56, 6, 20, (x) => rect(x, 13, 12, 52, sand))
      rect(-66, 63, 132, 10, sand)
      star(-65, -54, 8)
    },
  ),
  destination(
    'jerusalem',
    'Thành cổ Jerusalem',
    'IL',
    [
      [31.778, 35.235, 13],
      [32.01, 34.886, 5],
    ],
    ({ dome, rect, row, path, line, star }) => {
      dome(0, 27, 1.29, gold, blue)
      path('M-84 64V-3H-63V10H-45V-3H-24V19H24V-3H45V10H63V-3H84V64Z', sand)
      row(-79, 5, 32, (x) => rect(x, 27, 28, 13, clay, 2))
      line('M-82 51H82M-54 53V63M49 53V63')
      path('M-17 65V42Q0 14 17 42V65Z', ink)
      star(63, -46)
    },
  ),
  destination(
    'riyadh',
    'Tháp Kingdom Centre',
    'SA',
    [
      [24.711, 46.674, 24],
      [24.958, 46.7, 6],
    ],
    ({ path, line, sun, palm }) => {
      sun(38, -35, 29)
      path('M-52 62L-42 -79Q-8 -87 26 -79L36 62Z', blue)
      path('M-34 -69Q-8 6 18 -69Q-8 -74 -34 -69Z', ice)
      path('M-34 -46L-24 -26L-26 50H-43Z', sky, 0)
      line('M-7 -15V48M-25 16H12M-26 29H13')
      palm(51, 65, 0.92, -0.15)
      path('M-80 66Q-34 43 4 59T82 61L67 77H-67Z', sand)
    },
  ),
  destination(
    'muscat',
    'Lư hương Muscat',
    'OM',
    [
      [23.61, 58.5, 24],
      [23.59, 58.284, 5],
    ],
    ({ path, oval, line, group, a, star }) => {
      group(0, -32, 0.13 * a, () =>
        path('M-18 0C-49 -36 6 -27 -2 -61C31 -31 -14 -28 2 -5Q21 -14 22 -33Q42 -10 17 3Z', ice),
      )
      oval(0, -29, 61, 15, ink)
      path('M-61 -29Q0 -6 61 -29L43 7L23 18L30 49L47 59V72H-47V59L-30 49L-23 18L-43 7Z', white)
      path('M-51 -8Q0 10 51 -8L43 7Q0 25 -43 7Z', teal)
      line('M-26 25H26M-28 45H28M-46 59H46')
      oval(0, 35, 9, 8, gold, 3)
      star(65, -53)
    },
  ),
  destination(
    'giza-camel',
    'Lạc đà Giza',
    '',
    [[29.959, 31.116, 2]],
    ({ sun, path, line, dot, group, a }) => {
      sun(-36, -36, 37)
      path('M-89 48L-42 -36L10 48Z', gold)
      group(0, 0, 0.024 * a, () => {
        path(
          'M-72 24Q-65 -12 -42 -5Q-15 -57 9 -3Q28 13 34 -44Q34 -76 61 -66L80 -54Q90 -32 55 -41Q61 27 25 33L21 68H7L5 34H-39L-44 68H-58L-56 22L-75 39Z',
          sand,
        )
        path('M-46 -5Q-15 4 12 -5L6 17L-16 26L-41 16Z', red)
        line('M-35 4l18 10L0 5M63 -49l16 1M43 -63l-6 -12')
        dot(55, -56, 4)
      })
      line('M-74 70H58')
    },
  ),
  destination(
    'istanbul',
    'Mái vòm Istanbul',
    'TR',
    [
      [41.008, 28.98, 23],
      [41.26, 28.74, 7],
      [40.9, 29.31, 6],
    ],
    ({ spire, dome, path, line, group, a }) => {
      for (const x of [-72, 65]) spire(x, 54, 1.24, blue, sand)
      dome(-6, 40, 1.29, sky, sand)
      for (const x of [-44, 32]) dome(x, 57, 0.78, blue, sand)
      dome(-6, 60, 0.72, sky)
      group(56, 47, 0.34 + 0.05 * a, () => {
        line('M0 31V-12', 5)
        path('M0 21Q-28 17 -31 -1Q-6 3 0 21Z', leaf)
        path('M0 -4Q-24 -4 -19 -45L-5 -33L0 -52L9 -32L22 -42Q21 -5 0 -4Z', red)
      })
    },
  ),
  destination(
    'cappadocia',
    'Khinh khí cầu Cappadocia',
    '',
    [
      [38.64, 34.83, 28],
      [38.77, 34.53, 6],
      [38.77, 35.495, 6],
    ],
    ({ path, group, line, rect, a }) => {
      path('M-92 64L-62 2L-51 39L-28 11L-8 53L16 38L40 55L66 -1L91 66Q3 89 -92 64Z', sand)
      path('M-75 18L-61 -13L-48 18ZM52 16L67 -12L80 16Z', clay)
      for (const [x, y, s, c] of [
        [45, -32, 0.59, teal],
        [-23, -29, 1, red],
      ] as const)
        group(
          x,
          y + 4 * Math.sin(a + x),
          0.04 * a,
          () => {
            path('M-13 39C-17 17 -51 13 -47 -23C-42 -72 42 -72 47 -23C51 13 17 17 13 39Z', c)
            path('M-6 38C-11 8 -42 -27 -9 -57Q0 -60 9 -57C42 -27 11 8 6 38Z', gold, 3)
            line('M0 -56V36M-13 39L-9 52M13 39L9 52')
            rect(-11, 49, 22, 14, cocoa)
          },
          s,
        )
    },
  ),
  destination(
    'marrakech',
    'Cổng Marrakech',
    'MA',
    [[31.63, -7.99, 18]],
    ({ rect, path, row, palm, line, star }) => {
      palm(-60, 59, 1.14, -0.15)
      rect(-46, -51, 119, 114, clay)
      row(-46, 6, 21, (x) => rect(x, -63, 14, 14, sand))
      path('M-28 64V20Q-44 -22 13 -39Q70 -22 54 20V64Z', sand)
      path('M-15 64V16Q-29 -13 13 -25Q55 -13 41 16V64Z', teal)
      line('M13 -24V61M-14 21H40M-14 49H40')
      star(14, 35, 10)
    },
  ),
  destination(
    'tunis',
    'Cửa xanh Sidi Bou Saïd',
    'TN',
    [[36.81, 10.18, 20]],
    ({ path, rect, oval, row, star, flower, line }) => {
      path('M-64 69V-13C-64 -95 64 -95 64 -13V69Z', white)
      path('M-47 68V-11C-47 -75 47 -75 47 -11V68Z', blue)
      line('M0 -56V67M-45 -7H46M-46 51H45')
      row(-24, 2, 48, (x) => {
        oval(x, 20, 12, 18, sky, 3)
        oval(x, 19, 6, 8, gold, 3)
        star(x, -25, 7, white)
      })
      rect(-73, 68, 146, 9, sky)
      flower(-55, -35, 0.77)
      flower(-33, -62, 0.55, red)
    },
  ),
  destination(
    'cape-town',
    'Chim cánh cụt Cape Town',
    'ZA',
    [
      [-33.925, 18.424, 24],
      [-34.197, 18.451, 6],
    ],
    ({ path, sun, sea, bird, line }) => {
      sun(-36, -40, 31)
      path('M-95 27L-70 -16L-57 -21L-48 -44H31L44 -25L63 -34L92 27Z', stone)
      path('M-74 15L-46 -29L-56 8L-25 -22L-37 17L12 -31L2 21Z', blue, 0)
      line('M-40 -36H19')
      sea(30, teal)
      bird(31, 17, 1.12)
    },
  ),
  destination(
    'kenya-safari',
    'Hươu cao cổ Maasai Mara',
    'KE',
    [
      [-1.41, 35.01, 65],
      [-1.29, 36.82, 24],
    ],
    ({ path, oval, line, dot, sun, group, a }) => {
      sun(-42, -31, 36, red)
      path('M-55 57L-46 5L-74 -17L-42 -4L-13 -29L-35 5L-36 57Z', cocoa)
      path('M-91 -14Q-86 -33 -66 -32Q-45 -56 -14 -37Q9 -38 13 -17Q-33 -6 -91 -14Z', leaf)
      path('M-8 71L23 -34L49 -22L36 72Z', gold)
      for (const [x, y] of [
        [21, -3],
        [32, 17],
        [13, 33],
        [25, 56],
      ] as const)
        oval(x, y, 8, 10, cocoa, 0)
      group(35, -41, 0.07 * a, () => {
        line('M-10 -18l-6 -20M12 -18l4 -19', 6)
        oval(-16, -38, 5, 5, cocoa, 3)
        oval(16, -37, 5, 5, cocoa, 3)
        path('M-19 -6Q-50 -3 -47 -23Q-26 -26 -19 -16M16 -12Q31 -31 44 -18Q39 -3 18 -2', gold)
        oval(0, 0, 25, 30, gold)
        dot(-11, -6, 4)
        dot(11, -6, 4)
        oval(0, 16, 27, 15, sand)
        dot(-10, 14, 3)
        dot(10, 14, 3)
      })
      line('M-72 57H-8')
    },
  ),
  destination(
    'serengeti',
    'Voi dưới núi Kilimanjaro',
    'TZ',
    [
      [-2.33, 34.83, 108],
      [-3.07, 37.355, 52],
      [-3.43, 37.07, 6],
    ],
    ({ peak, sun, path, oval, dot, group, a }) => {
      sun(39, -44, 27, red)
      peak(-7, -16, 0.92, plum)
      oval(-19, 23, 55, 39, stone)
      path('M-64 36L-66 70H-43L-38 47L-11 49L-8 70H14V28', stone)
      group(35, 15, 0.045 * a, () => {
        path('M-24 10C-26 -55 37 -44 34 -4Q29 41 49 23L55 33Q24 68 14 23Q-6 30 -24 10Z', stone)
        path('M-5 -22C-50 -64 -70 4 -28 23Q-3 38 -5 -22Z', plum)
        path('M4 13Q13 29 29 27Q12 44 0 26Z', white, 3)
        dot(13, -4, 5)
      })
    },
  ),
  destination(
    'victoria-falls',
    'Thác Victoria',
    'ZW',
    [[-17.924, 25.857, 28]],
    ({ path, line, group, a, sun }) => {
      sun(27, -42, 27)
      path('M-93 -26Q-47 -61 0 -42T92 -38L76 44L40 63L-75 46Z', cocoa)
      path('M-85 -27Q-48 -44 0 -33T83 -31L60 44H-65Z', sky)
      path(
        'M-73 -28L-56 18L-57 -30L-30 -31L-22 32L-13 -30L15 -26L13 32L33 -25L57 -25L45 36L67 -26L59 49H-59Z',
        white,
        0,
      )
      group(0, 3 * a, 0, () =>
        path('M-85 53Q-97 33 -65 28Q-52 4 -20 29Q2 9 27 31Q55 7 67 34Q97 33 86 56Q18 84 -85 53Z', ice),
      )
      line('M-57 49q13 -12 26 0M12 55q18 -11 31 -2')
    },
  ),
  destination(
    'madagascar',
    'Vượn cáo Madagascar',
    'MG',
    [
      [-20.25, 44.42, 55],
      [-18.88, 47.51, 25],
    ],
    ({ path, oval, dot, line, group, a }) => {
      path('M-81 61Q-56 24 -60 -37L-80 -59L-53 -49L-41 -72L-37 -48L-9 -56L-33 -34Q-33 28 -10 61Z', clay)
      path('M-92 -55Q-91 -77 -65 -71Q-47 -96 -26 -73Q-4 -83 6 -57Q-37 -45 -92 -55Z', leaf)
      line('M-52 -16L-58 37M-42 -6L-39 22')
      group(29, 23, 0.05 * a, () => {
        path('M-34 -4L-45 -49L-11 -32Q0 -36 11 -32L45 -49L34 -4Q48 36 0 48Q-48 36 -34 -4Z', stone)
        oval(0, 7, 36, 32, white, 2)
        for (const x of [-16, 16]) {
          oval(x, 1, 14, 17, ink)
          dot(x, 0, 10, gold)
          dot(x, 0, 5)
          dot(x - 2, -3, 2, white)
        }
        oval(0, 20, 8, 5, ink)
      })
    },
  ),
  destination(
    'mauritius',
    'Núi Le Morne',
    'MU',
    [[-20.29, 57.57, 52]],
    ({ path, sea, palm, flower, sun }) => {
      sun(44, -36, 30)
      path('M-76 33L-29 -18L-19 -52L20 -52L29 -40L39 -37L47 -8L83 33Z', teal)
      path('M-64 32L-12 -38L-18 6L9 -26L-1 15L25 -6L54 32Z', leaf, 0)
      sea(34)
      palm(-55, 49, 1, -0.13)
      flower(43, 47, 0.95, white)
    },
  ),
  destination(
    'paris',
    'Tháp Eiffel và bánh sừng bò',
    'FR',
    [
      [48.858, 2.294, 21],
      [49.01, 2.55, 6],
      [49.45, 2.11, 5],
    ],
    ({ path, line, rect, star, group, a }) => {
      path('M-85 69Q-33 11 -28 -73H-15Q-12 9 39 69H12Q-21 14 -58 69Z', stone)
      path('M-33 3L-21 -39L-12 3Z', white, 3)
      line('M-21 -89V-73M-47 14l37 15M2 14l-42 15M-68 51l16 7M10 52l13 9')
      rect(-58, 27, 74, 9, blue)
      rect(-44, 2, 45, 8, blue)
      rect(-32, -69, 21, 8, blue)
      group(53, 3, 0.39 + 0.05 * a, () => {
        path(
          'M-29 37Q-56 2 -32 -22Q-19 -35 -9 -29Q4 -35 20 -28Q54 -9 29 37Q30 14 12 6Q0 0 -12 6Q-30 14 -29 37Z',
          gold,
        )
        path('M-18 -28Q0 -40 18 -28L10 4H-10Z', sand, 3)
        line('M-40 -4l23 -8M40 -4l-23 -8M-37 15l14 -5M36 15l-13 -5')
      })
      star(21, -58)
      star(-69, -25, 7)
    },
  ),
  destination('nice', 'Bãi biển Nice', '', [[43.696, 7.27, 15]], ({ sun, sea, path, line, group, a }) => {
    sun(43, -43, 27)
    sea(19)
    path('M-90 48Q-34 7 29 44L87 46Q58 86 -66 70Z', sand)
    group(-18, -24, -0.22 + 0.03 * a, () => {
      line('M0 -48V81', 5)
      path('M-67 9Q-8 -88 67 9Q50 21 33 9Q15 21 0 9Q-17 21 -33 9Q-52 21 -67 9Z', red)
      path('M-33 9Q-24 -25 0 -39Q-9 -9 0 9Q-17 21 -33 9ZM33 9Q31 -16 0 -39Q39 -31 67 9Q50 21 33 9Z', white, 2)
    })
    line('M10 61l44 -9L73 62L26 70Z')
  }),
  destination(
    'mont-saint-michel',
    'Đảo Mont-Saint-Michel',
    '',
    [
      [48.636, -1.511, 5],
      [48.07, -1.735, 5],
    ],
    ({ path, spire, house, sea, star }) => {
      path('M-90 55L-60 8L-33 -5L-18 -45L27 -33L78 52Z', stone)
      spire(4, 16, 1, ink, sand)
      spire(-22, 25, 0.6, blue)
      for (const x of [-52, -29, -6, 17, 40]) house(x, 54, 0.64, sand, ink)
      path('M-85 58L-69 31L-32 45L16 27L71 33L88 59Z', stone)
      sea(57)
      star(47, -43)
    },
  ),
  destination(
    'london',
    'Big Ben và xe buýt London',
    'GB',
    [
      [51.501, -0.125, 24],
      [51.47, -0.454, 6],
      [51.15, -0.18, 6],
      [51.89, 0.24, 6],
      [51.875, -0.37, 6],
      [51.57, 0.695, 5],
    ],
    ({ path, rect, line, clock, oval, row, group, a, star }) => {
      rect(-68, -39, 46, 108, sand)
      path('M-73 -39L-60 -57L-45 -92L-30 -57L-17 -39Z', teal)
      clock(-45, -16, 18)
      line('M-68 7H-21M-57 16V59M-44 16V59M-32 16V59')
      group(24, 23 + 2 * a, 0, () => {
        path('M-60 37V-32Q-60 -48 -43 -48H43Q60 -48 60 -32V37Z', red)
        for (const y of [-36, -4]) row(-50, 4, 26, (x) => rect(x, y, 21, 21, ice))
        rect(27, -4, 22, 40, sky)
        line('M-59 -10H59M-54 25H22')
        for (const x of [-36, 34]) {
          oval(x, 39, 13, 13, ink)
          oval(x, 39, 6, 6, white, 0)
        }
      })
      star(29, -57)
    },
  ),
  destination(
    'edinburgh',
    'Lâu đài Edinburgh',
    '',
    [[55.949, -3.2, 18]],
    ({ path, rect, row, arches, house, star }) => {
      path('M-89 64L-63 -10L54 -14L84 38L94 64Z', stone)
      house(-13, -3, 0.88, sand, ink)
      rect(-65, -22, 129, 44, sand)
      for (const x of [-74, 29]) {
        rect(x, -41, 45, 65, clay)
        row(x, 3, 17, (u) => rect(u, -50, 11, 12, clay))
        arches(x + 13, 1, 2, 18, 19)
      }
      path('M-92 70L-69 15L-17 30L27 11L69 25L92 68L33 47L-22 67Z', teal)
      star(54, -68)
    },
  ),
  destination('dublin', 'Cỏ ba lá Dublin', 'IE', [[53.35, -6.26, 19]], ({ group, a, path, line, star }) => {
    group(0, 0, 0.07 * a, () => {
      path('M-5 0Q7 49 -39 69L-21 79Q16 50 8 0Z', teal)
      for (const r of [-1.25, 1.25, 0])
        group(0, 9, r, () => {
          path('M0 0C-82 -42 -26 -110 0 -72C26 -110 82 -42 0 0Z', r ? teal : leaf)
          path('M-30 -49Q-28 -78 -11 -68Q-23 -64 -24 -48Z', mint, 0)
          line('M0 -5V-48')
        })
    })
    star(53, 52)
    star(-61, -62, 7)
  }),
  destination(
    'amsterdam',
    'Xe đạp bên kênh Amsterdam',
    'NL',
    [[52.37, 4.895, 19]],
    ({ house, sea, oval, line, group, a, dot }) => {
      house(-49, 24, 1.2, clay, white)
      house(0, 24, 1.27, blue, white)
      house(49, 24, 1.16, gold, white)
      sea(28)
      group(0, 50, 0.025 * a, () => {
        for (const x of [-40, 40]) {
          oval(x, 0, 26, 26, ice, 5)
          dot(x, 0, 4)
        }
        line('M-40 0L-16 -32L0 0H-40L-15 -30H26L0 0M40 0L22 -46H35M-23 -44L0 0M-34 -44H-14', 6)
        dot(0, 0, 6, red)
      })
    },
  ),
  destination(
    'belgian-waffle',
    'Bánh waffle Bỉ',
    'BE',
    [
      [50.85, 4.35, 19],
      [51.21, 3.225, 14],
      [50.46, 4.45, 5],
    ],
    ({ group, a, path, row, rect, oval, dot, star }) => {
      group(-5, 2, -0.22 + 0.03 * a, () => {
        path('M-64 -49Q-64 -69 -45 -69H42Q65 -69 65 -47V53Q65 74 43 74H-43Q-64 74 -64 53Z', clay)
        rect(-64, -67, 125, 128, gold, 4)
        row(-53, 4, 29, (x) => row(-56, 4, 29, (y) => rect(x, y, 20, 20, clay, 2.5)))
        oval(32, -35, 35, 22, white)
        path('M6 -41Q33 -55 31 -77Q78 -48 56 -35Z', white)
        path('M32 -34Q69 -66 81 -27Q66 23 32 -34Z', red)
        for (const x of [49, 61, 70]) dot(x, -27, 2, white)
        path('M55 -41L38 -53L56 -51L69 -63L66 -48L80 -41Z', leaf, 3)
      })
      star(-76, 43)
    },
  ),
  destination(
    'berlin',
    'Cổng Brandenburg',
    'DE',
    [
      [52.516, 13.378, 22],
      [52.366, 13.503, 6],
    ],
    ({ rect, path, row, line, star }) => {
      rect(-83, 53, 166, 14, sand)
      row(-71, 6, 26, (x) => {
        rect(x, -20, 13, 73, sand)
        rect(x - 3, -25, 19, 10, clay)
        line(`M${x + 6} -7v50`, 2)
      })
      rect(-84, -38, 168, 15, sand)
      rect(-69, -50, 138, 12, clay)
      rect(-37, -58, 74, 10, sand)
      row(-27, 4, 16, (x) => path(`M${x} -59l-4 -16l6 -6l7 9l-3 13Z`, teal, 2.5))
      star(0, -82, 10)
    },
  ),
  destination(
    'munich',
    'Bánh pretzel Munich',
    '',
    [
      [48.137, 11.575, 21],
      [48.354, 11.786, 6],
    ],
    ({ group, a, path, dot }) => {
      group(0, 0, -0.14 + 0.035 * a, () => {
        // Three holes in the knot, wound against the outer contour.
        path(
          'M0 -21C32 -92 98 -64 90 -3C84 41 48 67 0 67C-48 67 -84 41 -90 -3C-98 -64 -32 -92 0 -21Z M-18 0C-50 -63 -81 -23 -54 14Q-47 26 -18 0Z M18 0Q47 26 54 14C81 -23 50 -63 18 0Z M-23 39Q0 46 23 39L0 19Z',
          clay,
          5,
        )
        path('M-57 22Q-28 15 0 -21L17 0Q-12 35 -37 45Q-53 48 -57 22Z', clay, 4)
        path('M-17 0Q18 41 43 44Q59 43 58 22Q24 11 0 -21', clay, 4)
        path('M-79 -12Q-74 -57 -37 -46Q-66 -41 -70 -12ZM30 -41Q69 -63 78 -16Q60 -47 30 -41Z', sand, 0)
        for (const [x, y] of [
          [-77, 3],
          [-50, -44],
          [-32, -35],
          [3, 1],
          [42, -41],
          [66, -28],
          [73, 6],
          [31, 29],
          [-13, 54],
          [-42, 31],
        ] as const)
          dot(x, y, 3.8, white)
      })
    },
  ),
  destination(
    'neuschwanstein',
    'Lâu đài Neuschwanstein',
    '',
    [
      [47.558, 10.75, 5],
      [47.99, 10.24, 5],
    ],
    ({ spire, path, rect, arches, pine, star }) => {
      path('M-91 68L-48 9L44 5L87 79L28 64L-17 81Z', stone)
      spire(22, 32, 1.15, blue)
      rect(-49, -27, 79, 62, white)
      path('M-57 -27L-37 -51H12L34 -27Z', blue)
      arches(-36, -2, 4, 16, 15)
      arches(-36, 26, 4, 16, 18)
      spire(-51, 42, 0.84, ink)
      spire(49, 46, 0.85, blue)
      spire(-9, 48, 0.63, teal)
      pine(-73, 67, 0.88)
      pine(70, 73, 0.95)
      star(-50, -66)
    },
  ),
  destination(
    'swiss-alps',
    'Tàu đỏ trên dãy Alps',
    'CH',
    [
      [47.377, 8.54, 21],
      [46.686, 7.86, 24],
      [46.02, 7.75, 22],
    ],
    ({ peak, pine, path, rect, row, group, a, line }) => {
      peak(0, -13, 1, sky)
      pine(-65, 41)
      pine(65, 41, 0.85)
      group(4 * a, 33, -0.16, () => {
        path('M-81 -23H45Q67 -23 81 16L75 29H-81Z', red)
        row(-73, 5, 24, (x) => rect(x, -15, 18, 20, ice))
        path('M47 -15H56L70 5H47Z', sky)
        line('M-80 14H79M-84 34H81M-57 31v-4M36 31v-4', 5)
      })
    },
  ),
  destination(
    'vienna',
    'Vĩ cầm Vienna',
    'AT',
    [[48.208, 16.373, 22]],
    ({ group, path, line, oval, rect, star, a }) => {
      group(-9, 1, 0.55 + 0.03 * a, () => {
        path(
          'M0 -36C-39 -41 -46 -13 -27 1Q-15 17 -39 26C-70 80 70 80 39 26Q15 17 27 1C46 -13 39 -41 0 -36Z',
          clay,
        )
        oval(0, -82, 9, 13, cocoa)
        rect(-5, -78, 10, 93, ink)
        path('M-9 32H9L4 63H-4Z', ink)
        line('M-16 2q6 -6 2 8t-5 10M19 2q-6 -6 -2 8t5 10M-12 23H12M-14 -79H14')
      })
      line('M-13 -63L73 52M-22 -56L64 59M59 44L68 37', 4)
      star(-56, -24)
    },
  ),
  destination(
    'hallstatt',
    'Làng ven hồ Hallstatt',
    '',
    [
      [47.562, 13.65, 8],
      [47.793, 13.004, 5],
    ],
    ({ peak, house, spire, sea, pine }) => {
      peak(-12, -7, 0.95, teal)
      pine(63, 42, 1.32)
      house(-59, 43, 0.84, clay)
      house(-24, 43, 0.91, sand)
      spire(8, 47, 1.22, ink, white)
      house(40, 46, 0.8, pink)
      sea(47)
    },
  ),
  destination(
    'prague',
    'Tháp cầu Charles',
    'CZ',
    [[50.086, 14.414, 17]],
    ({ path, rect, spire, arches, sea, star }) => {
      rect(-36, -40, 72, 90, clay)
      path('M-45 -40L-24 -79H24L45 -40Z', ink)
      for (const x of [-34, 34]) spire(x, -19, 0.63, blue, sand)
      arches(-16, -9, 3, 16, 17, sand)
      path('M-17 49V20Q0 -9 17 20V49Z', ink)
      path('M-89 46V17L-31 30V53H-45Q-60 23 -75 50ZM89 46V17L31 30V53H45Q60 23 75 50Z', sand)
      sea(52)
      star(65, -49)
    },
  ),
  destination(
    'budapest',
    'Nhà Quốc hội Hungary',
    'HU',
    [[47.507, 19.046, 22]],
    ({ dome, rect, spire, arches, sea, row }) => {
      dome(0, 20, 1.22, red, sand)
      rect(-77, 4, 154, 45, white)
      arches(-65, 39, 9, 16, 24, clay)
      for (const x of [-72, 72]) spire(x, 48, 0.79, clay)
      row(-43, 5, 21, (x) => spire(x, 14, 0.38, red))
      sea(52)
    },
  ),
  destination(
    'poland',
    'Quảng trường cổ Ba Lan',
    'PL',
    [
      [50.061, 19.937, 17],
      [52.249, 21.012, 20],
      [52.45, 20.65, 5],
    ],
    ({ house, spire, clock, rect, path, star }) => {
      house(-55, 61, 0.99, gold, teal)
      house(54, 61, 1.13, pink)
      rect(-34, -9, 66, 70, clay)
      spire(-19, 7, 0.89, teal, clay)
      spire(17, 12, 0.68, ink, clay)
      clock(-18, -23, 10)
      path('M-20 61V29Q0 -3 20 29V61Z', sand)
      star(55, -55)
    },
  ),
  destination(
    'rome',
    'Đấu trường La Mã',
    'IT',
    [
      [41.89, 12.492, 21],
      [41.8, 12.25, 6],
    ],
    ({ path, row, arches, line, sun }) => {
      sun(42, -44, 29)
      path('M-86 47V-42Q-65 -73 17 -68V-45L39 -42V-19L65 -16L86 -1V47Q0 81 -86 47Z', sand)
      path('M-84 -40L-58 -50V53L-84 46Z', clay, 0)
      for (const y of [-37, -9, 19]) {
        const n = y < -20 ? 5 : y < 0 ? 7 : 9
        row(-72, n, 18, (x, i) => arches(x, y + 29 - 0.002 * x * x, 1, 17, 17, i < 1 ? cocoa : ink))
      }
      line('M-84 11Q-5 39 84 11M-84 -16Q-32 3 63 -10M-83 -43Q-48 -30 17 -35')
    },
  ),
  destination(
    'venice',
    'Thuyền gondola Venice',
    '',
    [
      [45.436, 12.335, 11],
      [45.65, 12.19, 5],
    ],
    ({ spire, dome, path, group, line, sea, a }) => {
      spire(-33, 20, 1, teal, clay)
      dome(21, 21, 0.85, white, sand)
      group(0, 30, 0.04 * a, () => {
        path('M-92 -27Q-68 7 -21 0L60 -5L83 -37L91 -34Q80 32 6 31Q-73 31 -92 -27Z', ink)
        path('M-48 -1L-35 -18H-5L9 -1Z', red)
        path('M-70 9Q-3 26 68 6Q2 36 -70 9Z', gold, 0)
        line('M83 -23h13M80 -16h13M76 -9h12M-76 34L-19 -37', 5)
      })
      sea(61)
    },
  ),
  destination(
    'florence',
    'Mái vòm Florence',
    '',
    [[43.773, 11.256, 14]],
    ({ path, line, rect, arches, star }) => {
      rect(-58, 14, 116, 52, white)
      path('M-65 13Q-60 -39 0 -69Q60 -39 65 13Z', clay)
      path('M-28 13Q-23 -39 0 -69Q23 -39 28 13Z', red, 3)
      rect(-8, -79, 16, 17, white)
      line('M0 -89V-79M-63 19H63M-59 56H59')
      arches(-44, 50, 5, 22, 18, teal)
      rect(-70, 63, 140, 9, teal)
      star(62, -44)
    },
  ),
  destination(
    'pisa',
    'Tháp nghiêng Pisa',
    '',
    [[43.723, 10.396, 8]],
    ({ group, rect, oval, arches, row, a, star }) => {
      group(0, -3, 0.2 + 0.012 * a, () => {
        rect(-27, -79, 54, 27, sand)
        arches(-16, -55, 3, 16, 16)
        rect(-39, -50, 78, 116, white)
        row(-49, 5, 23, (y) => {
          rect(-44, y, 88, 6, sand)
          arches(-30, y + 22, 5, 15, 13, blue)
        })
        oval(0, 69, 50, 8, sand)
      })
      star(-58, -49)
      star(58, 25, 7)
    },
  ),
  destination(
    'milan',
    'Nhà thờ chính tòa Milan',
    '',
    [
      [45.464, 9.19, 19],
      [45.63, 8.72, 6],
      [45.67, 9.7, 6],
    ],
    ({ path, spire, row, arches, oval, line, star }) => {
      path('M-77 65V-13L-32 -32L0 -70L32 -32L77 -13V65Z', white)
      row(-72, 7, 24, (x) => spire(x, 14, 0.94 - Math.abs(x) / 164, ice, white))
      arches(-57, 59, 5, 28, 22, stone)
      oval(0, -3, 16, 16, sky)
      line('M0 -17V11M-13 -3H13M-84 67H84')
      star(53, -61)
    },
  ),
  destination(
    'amalfi',
    'Chanh vàng Amalfi',
    '',
    [
      [40.634, 14.602, 15],
      [40.886, 14.29, 5],
    ],
    ({ group, oval, path, line, a, star }) => {
      group(0, 0, 0.05 * a, () => {
        path('M-74 -63Q-8 -92 2 -45Q56 -84 84 -48Q41 -15 2 -39Q-52 -20 -74 -63Z', leaf)
        line('M-49 -57L4 -42L54 -53M5 -42L14 -69')
        for (const x of [-32, 32])
          group(x, x / 4, x / 65, () => {
            path('M0 -48C52 -47 48 35 9 48Q0 64 -9 48C-48 35 -52 -47 0 -48Z', gold)
            oval(-15, -15, 7, 15, white, 0)
            line('M15 18l1 2M7 28l1 2', 2)
          })
      })
      star(-71, 49)
    },
  ),
  destination(
    'barcelona',
    'Vương cung thánh đường Sagrada Família',
    'ES',
    [
      [41.404, 2.174, 19],
      [41.9, 2.76, 5],
    ],
    ({ path, row, line, oval, star, group }) => {
      row(-57, 4, 38, (x) =>
        group(
          x,
          44,
          0,
          () => {
            path('M-18 0L-9 -99Q0 -128 9 -99L18 0Z', sand)
            oval(0, -109, 6, 9, gold, 3)
            line('M0 -90v12M0 -68v11M0 -48v10', 5)
          },
          Math.abs(x) > 30 ? 0.86 : 1.12,
        ),
      )
      path('M-79 65L-64 15L-34 25L0 -26L34 25L64 15L79 65Z', clay)
      path('M-22 65Q-16 20 0 7Q16 20 22 65Z', ink)
      oval(0, -5, 8, 8, sky)
      star(70, -60)
    },
  ),
  destination(
    'madrid',
    'Churros và sô-cô-la Madrid',
    '',
    [[40.417, -3.704, 21]],
    ({ path, oval, group, a, line, star }) => {
      oval(-4, 61, 82, 16, sky)
      oval(53, 20, 32, 27, white)
      oval(54, 20, 17, 13, sky)
      path('M-69 -7H50Q51 65 -10 65Q-69 65 -69 -7Z', white)
      path('M-65 18Q-9 41 46 18L40 33Q-9 55 -59 33Z', red, 3)
      oval(-10, -6, 59, 20, sand)
      oval(-10, -4, 51, 14, cocoa, 2)
      group(-15, -4, 0.045 * a, () => {
        path('M-29 3C-69 -90 47 -111 39 3L20 4C28 -81 -37 -60 -10 6Z', gold)
        line('M-20 0C-52 -77 38 -89 29 1', 2)
        path('M-31 -7Q-21 -13 -12 -5L-9 6L-28 5ZM20 -6Q31 -15 40 -6L38 3L20 6Z', cocoa, 0)
      })
      star(49, -51)
      star(-76, -33, 7)
    },
  ),
  destination(
    'seville',
    'Quạt flamenco Sevilla',
    '',
    [[37.39, -5.99, 17]],
    ({ group, a, path, line, oval, flower }) => {
      group(0, 48, 0.05 * a, () => {
        for (let i = -4; i <= 4; i++)
          group(0, 0, i * 0.305, () => {
            path('M0 9L-16 -87Q0 -111 16 -87Z', i % 2 ? red : pink, 3)
            path('M-11 -65L0 -82L11 -65L0 -54Z', ink, 0)
            line('M0 -42V0')
          })
        oval(0, 0, 10, 10, gold)
      })
      flower(41, 39, 0.83, red)
    },
  ),
  destination(
    'lisbon',
    'Tàu điện vàng Lisbon',
    'PT',
    [[38.714, -9.14, 18]],
    ({ tram, group, a, star, house }) => {
      house(-59, 50, 0.8, blue)
      house(60, 43, 0.84, clay)
      group(0, 0, 0.085 + 0.02 * a, () => tram(gold))
      star(-65, -47)
    },
  ),
  destination('porto', 'Cầu Dom Luís I', '', [[41.14, -8.61, 17]], ({ path, line, sea, house }) => {
    house(-58, 9, 0.94, gold)
    house(-20, 9, 0.91, red)
    house(23, 10, 0.72, teal)
    house(56, 10, 0.89, sand)
    path('M-89 1H89V14Q39 13 70 60H54Q0 -28 -54 60H-70Q-39 13 -89 14Z', stone)
    line('M-74 46H74M-62 14l13 15M62 14l-13 15M-21 12v9M21 12v9')
    sea(56, teal)
  }),
  destination(
    'athens',
    'Đền Parthenon',
    'GR',
    [
      [37.972, 23.726, 18],
      [37.936, 23.944, 6],
    ],
    ({ sun, path, rect, row, line }) => {
      sun(38, -49, 27)
      row(-73, 8, 19, (x) => {
        path(`M${x} 48l3 -69h10l3 69Z`, white, 3)
        line(`M${x + 8} -12v51`, 2)
      })
      rect(-84, -29, 168, 13, sand)
      path('M-90 -29L0 -65L90 -29Z', white)
      path('M-59 -35L0 -55L59 -35Z', sand, 3)
      rect(-82, 48, 164, 10, sand)
      rect(-90, 58, 180, 10, white)
    },
  ),
  destination(
    'santorini',
    'Mái vòm xanh Santorini',
    '',
    [[36.41, 25.43, 15]],
    ({ dome, sea, rect, path, arches, flower, line }) => {
      sea(47, blue)
      rect(-79, 8, 62, 52, white)
      dome(-48, 16, 0.98, blue)
      path('M27 50V-59Q51 -86 75 -59V50Z', white)
      arches(51, -20, 1, 39, 15, blue)
      line('M51 -81v19M44 -75h14')
      dome(10, 67, 1.23, blue)
      flower(-59, 51, 0.63)
    },
  ),
  destination(
    'dubrovnik',
    'Tường thành Dubrovnik',
    'HR',
    [
      [42.641, 18.109, 13],
      [42.56, 18.27, 5],
    ],
    ({ house, rect, row, path, sea, sun }) => {
      sun(-40, -38, 29)
      house(-28, 18, 1, sand)
      house(10, 21, 0.93, white)
      house(48, 22, 1.07, sand)
      path('M-71 9L82 24V52L-75 59Z', sand)
      rect(-79, -9, 46, 67, stone)
      row(-79, 3, 17, (x) => rect(x, -18, 12, 13, stone))
      path('M-15 54V37Q1 13 17 37V54Z', ink)
      sea(56, teal)
    },
  ),
  destination(
    'copenhagen',
    'Bến cảng Nyhavn',
    'DK',
    [[55.68, 12.59, 18]],
    ({ house, sea, path, line, group, a }) => {
      house(-63, 22, 1, red, ink)
      house(-21, 22, 1.15, gold, ink)
      house(21, 22, 0.96, teal, ink)
      house(63, 22, 1.12, clay, ink)
      sea(31)
      group(8 * a, 51, 0, () => {
        path('M-54 -5H55L33 18H-34Z', red)
        path('M-1 -55L-36 -12H-1ZM6 -45V-12H41Z', white)
        line('M0 -60V-3')
      })
    },
  ),
  destination(
    'stockholm',
    'Ngựa gỗ Dala',
    'SE',
    [
      [59.33, 18.07, 20],
      [59.65, 17.92, 6],
      [58.79, 16.91, 5],
    ],
    ({ path, line, dot, flower, group, a }) => {
      group(0, 0, 0.035 * a, () => {
        path(
          'M-73 68L-65 -7L-77 -32L-48 -25H6L32 -75L41 -58L58 -74L61 -48L87 -17L72 -1L45 -8L36 24L50 68H26L5 26H-31L-49 68Z',
          red,
        )
        path('M-55 -25H5L-3 8Q-26 29 -48 5Z', blue)
        line('M25 -39L53 -18M18 -29L44 -10M66 -36L52 -9')
        flower(-24, -7, 0.46, white)
        dot(53, -39, 5)
        path('M-61 40L-42 45L-47 54L-63 49ZM21 43L40 37L44 46L26 53Z', gold, 2)
      })
    },
  ),
  destination(
    'norway-fjords',
    'Vịnh hẹp Na Uy',
    'NO',
    [
      [59.914, 10.752, 22],
      [60.19, 11.1, 6],
      [60.39, 5.32, 22],
      [62.1, 7.2, 46],
      [60.86, 7.11, 36],
      [59.18, 10.26, 5],
    ],
    ({ path, sea, sun, line, pine, group, a }) => {
      sun(0, -36, 27)
      path('M-93 -43L-38 -75L-24 -20L-4 10L44 -49L85 -64L92 47H-88Z', stone)
      path('M-88 -25L-53 -47L-44 4L-17 33L-90 52ZM94 -42L49 -20L46 5L10 36L88 51Z', teal)
      pine(-66, 45, 0.95, ink)
      pine(63, 45, 0.78, ink)
      sea(43)
      group(4 * a, 31, 0, () => {
        path('M-30 0H34L20 17H-20Z', red)
        path('M0 -48V-5H-27Z', white)
        line('M0 -49V0')
      })
    },
  ),
  destination(
    'tromso',
    'Cực quang Tromsø',
    '',
    [[69.65, 18.96, 24]],
    ({ oval, path, group, a, star, pine }) => {
      oval(0, 0, 81, 81, ink)
      group(0, 0, 0.055 * a, () => {
        path('M-71 8Q-53 -82 -8 -43T69 -32Q53 31 3 -6T-71 8Z', teal, 0)
        path('M-69 8Q-45 -64 -2 -28T69 -32Q56 14 4 -12T-69 8Z', mint, 0)
      })
      path('M-88 38L-50 -4L-10 32L22 6L85 46L39 72L-37 77Z', ice)
      pine(-47, 59, 1, ink)
      pine(51, 63, 0.79)
      star(13, -58, 8, white)
      star(-26, -6, 6, white)
    },
  ),
  destination(
    'helsinki',
    'Nhà thờ Helsinki',
    'FI',
    [[60.17, 24.95, 20]],
    ({ dome, rect, row, path, star }) => {
      dome(0, 5, 1, teal)
      for (const x of [-56, 56]) dome(x, 22, 0.56, teal)
      rect(-79, 11, 158, 45, ice)
      row(-45, 6, 16, (x) => rect(x, 9, 10, 50, white))
      path('M-58 12L0 -17L58 12Z', white)
      rect(-66, 57, 132, 11, stone)
      rect(-76, 68, 152, 10, white)
      star(51, -54)
    },
  ),
  destination(
    'rovaniemi',
    'Tuần lộc Rovaniemi',
    '',
    [[66.5, 25.73, 35]],
    ({ line, oval, path, dot, group, a }) => {
      group(0, 0, 0.045 * a, () => {
        for (const x of [-1, 1])
          group(
            0,
            0,
            0,
            () => {
              line('M28 -9Q77 -39 63 -83M64 -50L42 -64L40 -80M47 -25Q86 -30 87 -51', 7)
              path('M29 -8Q65 -35 80 -12Q63 16 31 11Z', sand)
            },
            1,
            x < 0,
          )
        oval(0, 20, 47, 52, cocoa)
        oval(0, 45, 37, 30, sand)
        oval(0, 32, 18, 12, ink)
        dot(-6, 29, 4, white)
        dot(-20, 4, 5)
        dot(20, 4, 5)
        line('M0 44v8q-7 8 -14 1M0 52q7 8 14 1')
      })
    },
  ),
  destination(
    'reykjavik',
    'Hải âu cổ rụt Iceland',
    'IS',
    [
      [64.146, -21.94, 23],
      [63.985, -22.606, 6],
      [63.53, -19.51, 8],
    ],
    ({ path, oval, dot, group, a, line }) => {
      path('M-89 -39L-61 -67L31 -48L55 52H-87Z', teal)
      path('M-65 -58Q-34 -47 0 -49L-14 58H-82Z', sky)
      line('M-53 -40L-65 37M-34 -27L-42 16')
      group(26, 9, 0.05 * a, () => {
        oval(4, 17, 38, 47, ink)
        oval(-4, 22, 27, 37, white, 0)
        oval(4, -32, 35, 32, ink)
        oval(0, -32, 28, 24, white, 0)
        path('M-17 -30Q-52 -37 -65 -2L-19 -6Z', red)
        path('M-35 -28L-27 -6L-18 -7L-17 -31Z', gold, 2)
        dot(-3, -36, 6)
        dot(-5, -38, 2, white)
        oval(-4, 61, 20, 7, gold)
      })
    },
  ),
  destination(
    'moscow',
    'Mái vòm Moskva',
    'RU',
    [
      [55.753, 37.623, 25],
      [55.97, 37.415, 6],
      [55.41, 37.906, 6],
      [55.59, 37.26, 5],
      [55.55, 38.15, 5],
    ],
    ({ group, path, rect, line, arches, star }) => {
      for (const [x, y, c] of [
        [-48, 12, teal],
        [48, 12, blue],
        [0, -17, red],
      ] as const)
        group(x, y, 0, () => {
          rect(-20, 0, 40, 62, clay)
          arches(0, 55, 1, 26, 22, sand)
          path('M-18 0C-60 -43 -6 -40 0 -66C6 -40 60 -43 18 0Z', c)
          path('M-20 -4Q-26 -30 5 -54Q-8 -28 -20 -4ZM-7 0Q-3 -22 21 -40Q15 -18 3 0Z', white, 0)
          line('M0 -74V-65M-22 7H22')
        })
      path('M-32 76V44L0 19L32 44V76Z', red)
      arches(0, 76, 1, 33, 15)
      star(63, -64)
    },
  ),
  destination(
    'saint-petersburg',
    'Cầu mở Saint Petersburg',
    '',
    [[59.94, 30.31, 22]],
    ({ path, line, dome, spire, sea, sun, group, a }) => {
      sun(-41, -35, 34, pink)
      dome(24, 22, 1, gold, sand)
      spire(-18, 25, 0.96, gold)
      for (const flip of [true, false])
        group(
          0,
          0,
          0,
          () => {
            path('M82 50L20 -7L27 -14L93 35Z', blue)
            line('M75 31V-1L35 -6L65 23V-1M81 34V58', 4)
          },
          1,
          flip,
        )
      sea(53 + 2 * a)
    },
  ),
  destination(
    'tallinn',
    'Thành cổ Tallinn',
    'EE',
    [[59.437, 24.75, 15]],
    ({ spire, path, rect, arches, house, star }) => {
      spire(13, 33, 1.13, teal)
      house(47, 55, 0.98, sand)
      rect(-79, -9, 60, 73, stone)
      path('M-86 -9L-48 -67L-12 -9Z', red)
      arches(-66, 18, 3, 17, 13)
      path('M-26 63V34L81 22V62Z', sand)
      arches(-9, 55, 5, 18, 12)
      star(56, -49)
    },
  ),
  destination(
    'bran-castle',
    'Lâu đài Bran',
    'RO',
    [
      [45.515, 25.367, 6],
      [44.43, 26.102, 21],
    ],
    ({ path, spire, house, pine, sun, rect, arches }) => {
      sun(-39, -36, 32, pink)
      path('M-86 66L-40 -3L41 3L84 70Z', plum)
      rect(-45, -30, 80, 70, white)
      path('M-53 -30L-30 -61H15L37 -30Z', cocoa)
      arches(-30, 2, 3, 18, 18)
      spire(35, 41, 1.16, red)
      house(-30, 51, 0.89, sand, cocoa)
      pine(-70, 68, 1, ink)
      pine(64, 69, 0.82, teal)
    },
  ),
  destination(
    'malta',
    'Thuyền luzzu Malta',
    'MT',
    [[35.9, 14.44, 23]],
    ({ path, oval, dot, group, a, sea, sun, line }) => {
      sun(-39, -42, 25)
      group(0, 0, 0.045 * a, () => {
        path('M-79 -19Q0 -56 79 -19L47 54H-47Z', blue)
        path('M-79 -19L0 -44L79 -19L68 5L0 -15L-68 5Z', gold)
        path('M-66 12L0 -7L66 12L59 28L0 10L-59 28Z', red)
        path('M-9 52L-8 -58L0 -69L8 -58L9 52Z', teal)
        for (const x of [-39, 39]) {
          oval(x, -16, 16, 9, white, 3)
          dot(x, -16, 6)
        }
        line('M-54 -29l27 -5M54 -29l-27 -5')
      })
      sea(52)
    },
  ),
  destination(
    'new-york',
    'Tượng Nữ thần Tự do',
    'US',
    [
      [40.71, -74.006, 25],
      [40.64, -73.78, 6],
    ],
    ({ rect, path, line, oval, row, star }) => {
      rect(14, -26, 29, 91, blue)
      rect(41, -48, 26, 113, stone)
      rect(64, -10, 23, 75, sky)
      line('M46 -38V12M59 -38V12')
      path('M42 -48L50 -58L54 -79L58 -58L66 -48Z', stone, 3)
      row(1, 4, 14, (y) => line(`M22 ${y}h10M71 ${y}h7`))
      path('M-50 73L-39 4L-75 -37L-61 -46L-32 -21L-6 -17L16 5L6 30L23 73Z', teal)
      path(
        'M-41 -26L-61 -39L-41 -39L-54 -61L-34 -48L-32 -73L-21 -52L-7 -72L-9 -47L14 -57L0 -37L18 -33L-4 -23Z',
        mint,
      )
      oval(-22, -29, 16, 20, mint)
      line('M-37 -36H-7M-28 -28h1M-17 -28h1M-36 32L-8 -4M-23 62L-7 28')
      path('M-76 -39L-86 -63H-57L-62 -39Z', teal)
      path('M-80 -63Q-90 -76 -69 -93Q-71 -83 -64 -78Q-58 -71 -65 -63Z', gold)
      path('M-4 9L19 3L27 35L3 41Z', mint)
      star(24, -64, 8)
    },
  ),
  destination(
    'san-francisco',
    'Cầu Cổng Vàng',
    '',
    [
      [37.81, -122.47, 22],
      [37.62, -122.38, 6],
    ],
    ({ rect, path, line, row, group, a, sun }) => {
      sun(12, -42, 29)
      line('M-92 2Q-62 -31 -51 -68Q0 49 51 -68Q62 -31 92 2', 5)
      row(-40, 9, 10, (x) => line(`M${x} ${-10 - x * x * 0.022}V29`, 2.5))
      for (const x of [-51, 51])
        group(x, 0, 0, () => {
          rect(-10, -75, 20, 135, red)
          for (const y of [-62, -35, -8, 32]) rect(-4, y, 8, 17, ice, 2)
        })
      rect(-92, 21, 184, 13, red)
      group(4 * a, 0, 0, () =>
        path('M-93 62Q-90 38 -63 46Q-50 24 -24 44Q0 34 11 56Q51 37 65 49Q88 42 94 63Q7 85 -93 62Z', ice),
      )
    },
  ),
  destination(
    'los-angeles',
    'Hoàng hôn Los Angeles',
    '',
    [
      [34.053, -118.244, 24],
      [33.94, -118.41, 6],
      [33.675, -117.87, 6],
    ],
    ({ oval, path, palm, line, a }) => {
      oval(0, 0, 76, 76, gold)
      path('M-70 -20H70L74 2H-74ZM-72 11H72L64 33H-64ZM-57 41H57Q0 107 -57 41Z', red, 0)
      palm(35, 68, 1.37, 0.16)
      palm(-45, 63, 1, -0.21)
      path('M-88 73Q0 38 88 73Q0 91 -88 73Z', ink)
      line(`M-39 ${-44 + a * 3}q9 -5 16 4q8 -12 17 -8`)
    },
  ),
  destination(
    'las-vegas',
    'Xúc xắc Las Vegas',
    '',
    [[36.115, -115.17, 18]],
    ({ group, a, path, rect, dot, star }) => {
      path('M-88 6L-47 -51H47L88 6L47 61H-47Z', plum, 6)
      path('M-72 6L-39 -39H39L72 6L39 48H-39Z', pink, 3)
      for (const x of [-32, 32])
        group(x, x * 0.47, x / 89 + 0.07 * a, () => {
          rect(-32, -32, 64, 64, x < 0 ? red : white, 5)
          for (const y of [-18, 18]) for (const u of [-18, 18]) dot(u, y, 6, x < 0 ? white : ink)
          if (x < 0) dot(0, 0, 6, white)
        })
      star(36, -62, 16)
      star(-62, 55, 11, sky)
    },
  ),
  destination(
    'grand-canyon',
    'Đại vực Grand Canyon',
    '',
    [
      [36.06, -112.14, 58],
      [35.14, -111.67, 5],
    ],
    ({ sun, path, line }) => {
      sun(0, -39, 32)
      path('M-90 -49H-43L-35 -25L-14 -19L-7 8L15 6L21 -29L37 -31L44 -55H86L92 44L40 72H-50L-91 45Z', clay)
      path(
        'M-90 -31L-52 -29L-38 2L-15 5L-7 22L-56 14L-89 1ZM90 -33L55 -36L46 -5L25 4L21 20L68 6L88 10Z',
        sand,
        3,
      )
      path('M-86 19L-40 33L-11 28L-29 69H-58L-86 49ZM88 16L38 33L19 69H52L89 43Z', cocoa)
      path('M-8 13Q59 24 12 41T35 76H-16Q-55 55 0 38Q32 24 -8 13Z', sky)
      line('M-77 44l28 9M50 48l24 -10')
    },
  ),
  destination(
    'yellowstone',
    'Bò rừng Yellowstone',
    '',
    [
      [44.46, -110.83, 65],
      [43.61, -110.74, 5],
      [45.78, -111.15, 6],
    ],
    ({ path, oval, dot, group, a, pine }) => {
      group(
        -27,
        -10,
        0,
        () =>
          path(
            'M-36 47Q-12 10 -33 -17C-68 -44 -40 -70 -16 -46Q-15 -94 8 -79Q26 -71 15 -47Q62 -63 40 -27Q13 -11 14 42Z',
            ice,
          ),
        1 + 0.04 * a,
      )
      pine(60, 28, 1.3)
      oval(-10, 34, 64, 37, clay)
      path('M-61 49V78H-42L-37 54M-5 56L0 79H17V50', cocoa)
      oval(18, 23, 42, 49, cocoa)
      path('M21 25Q-6 26 0 -5Q10 11 28 3H61Q79 10 87 -9Q95 22 71 26L63 59L39 75L26 48Z', sand)
      oval(45, 28, 28, 34, cocoa)
      dot(34, 22, 4)
      dot(56, 22, 4)
      oval(45, 47, 19, 12, ink)
      dot(38, 46, 3, sand)
      dot(52, 46, 3, sand)
    },
  ),
  destination(
    'hawaii',
    'Ván lướt sóng Hawaii',
    '',
    [
      [21.31, -157.86, 56],
      [20.8, -156.33, 58],
      [19.64, -155.55, 95],
      [22.06, -159.5, 37],
    ],
    ({ group, path, flower, sea, a, line }) => {
      group(12, -4, 0.42 + 0.04 * a, () => {
        path('M0 -95Q46 -54 21 79L0 71L-21 79Q-46 -54 0 -95Z', gold)
        path('M0 -95L5 71H-5Z', red, 2)
        line('M-27 -21L28 0M-27 -11L28 10')
      })
      sea(52, teal)
      flower(-34, 18, 1.32, red)
      flower(44, 43, 0.75, pink)
    },
  ),
  destination(
    'miami',
    'Hồng hạc Miami',
    '',
    [
      [25.77, -80.19, 22],
      [26.07, -80.15, 6],
    ],
    ({ sun, path, oval, line, dot, sea, group, a }) => {
      sun(-25, -25, 47, sky)
      line('M-19 24V73M-5 24L27 48L-14 62', 5)
      group(0, 0, 0.035 * a, () => {
        path(
          'M-83 -3Q-16 -19 6 2C34 27 -25 -69 37 -76Q68 -77 67 -47L46 -40Q33 -63 24 -42C21 -30 68 49 -15 34Q-55 31 -83 -3Z',
          pink,
        )
        path('M-61 3Q-26 -8 -5 19Q-40 27 -61 3Z', red, 3)
        path('M53 -49Q87 -58 83 -24L62 -33Z', ink)
        oval(49, -59, 4, 4, ink, 0)
        dot(48, -60, 1, white)
      })
      sea(70)
    },
  ),
  destination(
    'chicago',
    'Pizza đế dày Chicago',
    '',
    [
      [41.88, -87.63, 24],
      [41.98, -87.91, 5],
    ],
    ({ rect, path, line, star, oval, dot, group, a }) => {
      rect(-67, -44, 33, 74, blue)
      rect(-29, -69, 40, 106, ink)
      rect(18, -39, 39, 80, sky)
      line('M-22 -86V-66M4 -86V-66M36 -55V-40')
      for (const x of [-56, -44, 28, 42]) line(`M${x} -30v12`, 4)
      for (const x of [-19, -7]) rect(x, -58, 6, 23, sky, 0)
      group(0, 18, -0.08 + 0.025 * a, () => {
        path('M-85 -7L31 -39Q80 -29 86 17L80 47L-82 25Z', clay)
        path('M-83 -6L27 -31L71 12L-84 25Z', gold)
        path('M-84 -7L30 -40Q70 -20 72 10L21 15L-83 8Z', red)
        path('M28 -44Q78 -39 87 9L83 41L69 44V13Q65 -9 22 -30Q16 -39 28 -44Z', sand)
        path(
          'M-83 5Q-65 9 -48 5Q-38 0 -30 7Q-23 12 -12 7L15 10L37 4L68 10L69 25L25 22Q18 22 19 37C19 52 4 52 5 37Q6 19 -9 20L-32 18Q-42 17 -41 33C-42 46 -54 45 -55 32L-56 18L-83 15Z',
          gold,
          3,
        )
        oval(9, -10, 11, 6, cocoa, 2)
        oval(38, -1, 9, 5, cocoa, 2)
        dot(-22, -5, 4, white)
        dot(21, -21, 4, white)
        path('M-12 -4Q-18 -17 -29 -12Q-25 -2 -12 -4Z', leaf, 2)
      })
      star(69, -56, 10)
    },
  ),
  destination(
    'washington-dc',
    'Điện Capitol',
    '',
    [
      [38.89, -77.01, 19],
      [38.95, -77.46, 7],
      [39.18, -76.67, 6],
    ],
    ({ dome, rect, arches, row, flower, line }) => {
      dome(0, 10, 1, ice)
      rect(-6, -84, 12, 14, white)
      rect(-82, 8, 164, 54, white)
      arches(-72, 52, 9, 18, 25, blue)
      rect(-46, 2, 92, 10, stone)
      row(-44, 6, 16, (x) => rect(x, 13, 8, 48, white))
      line('M-85 64H85')
      flower(-53, 44, 0.79)
      flower(56, 53, 0.63)
    },
  ),
  destination(
    'new-orleans',
    'Kèn jazz New Orleans',
    '',
    [[29.95, -90.07, 22]],
    ({ group, path, line, oval, rect, row, a, star }) => {
      group(-4, 0, -0.42 + 0.04 * a, () => {
        path(
          'M-84 -16H21Q56 -15 68 -57V37Q54 -4 20 -4H-43Q-67 13 -42 22H27Q47 17 28 0H49Q67 33 26 37H-42Q-90 29 -66 -5H-84Z',
          gold,
        )
        oval(68, -10, 15, 47, clay)
        oval(70, -10, 7, 30, cocoa, 0)
        row(-33, 3, 18, (x) => {
          rect(x, -28, 10, 48, sand)
          line(`M${x - 2} -32h14`, 5)
        })
      })
      star(-56, -53, 12, plum)
      star(57, 46, 10, teal)
    },
  ),
  destination(
    'seattle',
    'Tháp Space Needle',
    '',
    [[47.62, -122.35, 21]],
    ({ peak, path, oval, line, pine, star }) => {
      peak(0, 10, 0.9, sky)
      path('M-31 72Q-8 2 -23 -37H23Q8 2 31 72H15L0 -7L-15 72Z', white)
      oval(0, -41, 45, 13, teal)
      path('M-48 -44L-25 -58H25L48 -44Z', white)
      path('M-23 -58L0 -70L23 -58Z', red)
      line('M0 -87V-69M-22 -36H22')
      pine(-62, 65)
      pine(62, 65, 0.75)
      star(61, -50)
    },
  ),
  destination(
    'alaska',
    'Cá voi Alaska',
    '',
    [
      [61.22, -149.89, 130],
      [64.84, -147.72, 140],
      [58.3, -134.42, 115],
      [59.65, -151.54, 76],
    ],
    ({ peak, sea, path, group, a, line }) => {
      peak(-9, -15, 0.88, stone)
      group(0, 4 * a, 0, () => {
        path('M-14 60Q-8 10 -50 6Q-87 1 -91 -37Q-31 -42 0 -5Q34 -42 91 -37Q81 3 48 7Q12 11 14 60Z', ink)
        path('M-76 -25Q-33 -29 -8 1Q-36 -12 -55 -8ZM76 -25Q33 -29 8 1Q36 -12 55 -8Z', sky, 0)
        line('M-35 36l-17 -9M35 36l17 -9')
      })
      sea(55, teal)
    },
  ),
  destination(
    'toronto',
    'Tháp CN Toronto',
    'CA',
    [[43.642, -79.387, 24]],
    ({ rect, path, line, oval, group, a }) => {
      rect(-72, -3, 31, 65, sky)
      rect(6, -20, 27, 82, blue)
      rect(40, 9, 30, 53, stone)
      path('M-39 67L-24 -61H-17L-4 67Z', white)
      line('M-20 -88V-53', 5)
      oval(-20, -36, 28, 11, red)
      oval(-20, -42, 24, 7, ice)
      group(
        46,
        -28,
        0.24 + 0.06 * a,
        () =>
          path(
            'M0 -46L9 -24L20 -30L16 -7L35 -15L30 -4L43 -1L19 19L22 27L4 24L2 43H-2L-4 24L-22 27L-19 19L-43 -1L-30 -4L-35 -15L-16 -7L-20 -30L-9 -24Z',
            red,
          ),
        0.87,
      )
      line('M-84 64H82')
    },
  ),
  destination(
    'vancouver',
    'Thủy phi cơ Vancouver',
    '',
    [[49.28, -123.12, 22]],
    ({ peak, sea, group, a, path, rect, line, oval }) => {
      peak(4, -10, 0.98, teal)
      group(0, 9 + 4 * a, -0.1, () => {
        path('M-77 3L-89 -32H-70L-45 -5H-14L4 -25H42L62 -6Q88 0 73 16Q5 33 -77 3Z', red)
        rect(7, -21, 27, 19, ice)
        path('M-2 6L-57 -17H-27L39 5Z', white)
        line('M-23 16L-12 34M39 19L31 34M81 -19V30')
        oval(11, 35, 57, 6, white)
      })
      sea(58)
    },
  ),
  destination(
    'banff',
    'Hồ Louise Banff',
    '',
    [
      [51.425, -116.18, 62],
      [51.14, -114.01, 6],
    ],
    ({ peak, pine, path, group, a, line }) => {
      peak(-7, -13, 0.96, stone)
      path('M-88 12Q0 33 88 12L76 59Q0 96 -76 59Z', '#29d9ce')
      path('M-44 25L-10 56L12 31L30 38L45 23Z', ice, 0)
      pine(-68, 49, 1.16)
      pine(65, 38, 0.99)
      pine(-49, 55, 0.7, ink)
      group(6 * a, 52, 0, () => {
        path('M-40 -5Q0 4 40 -5L26 9H-26Z', red)
        line('M-20 17L9 -13', 4)
      })
    },
  ),
  destination(
    'niagara-falls',
    'Thác Niagara',
    '',
    [
      [43.08, -79.075, 13],
      [42.94, -78.73, 5],
    ],
    ({ oval, path, line, group, a, rect }) => {
      oval(0, -23, 88, 43, teal)
      path('M-87 -26Q-68 -50 0 -50T87 -26L71 34Q24 70 -71 34Z', sky)
      path('M-88 -26C-82 -60 82 -60 88 -26L76 11Q58 -19 40 -13Q0 -2 -40 -13Q-58 -19 -76 11Z', white)
      path('M-76 10Q0 -70 76 10L66 41Q0 11 -66 41Z', blue, 0)
      line('M-59 0l-3 19M-33 -11l-2 24M0 -18V6M33 -11l2 24M59 0l3 19')
      path(
        'M-73 -25L-67 12L-55 -32L-48 15L-30 -36L-19 16L-10 -32L4 18L21 -34L25 13L45 -30L49 20L65 -21L70 14L76 -26Q0 -57 -73 -25Z',
        ice,
        0,
      )
      group(0, 3 * a, 0, () =>
        path('M-85 40Q-84 18 -55 22Q-26 4 -9 24Q21 0 41 23Q77 10 85 40Q20 65 -85 40Z', ice),
      )
      rect(-23, 33, 46, 20, white)
      rect(-14, 23, 28, 12, sky)
      path('M-42 48H42L24 67H-23Z', red)
    },
  ),
  destination(
    'mexico-city',
    'Kỳ giông axolotl Xochimilco',
    'MX',
    [
      [19.433, -99.133, 24],
      [19.75, -99.02, 6],
    ],
    ({ group, a, oval, path, dot, line, star }) => {
      group(0, 2, 0.04 * a, () => {
        path('M-16 27Q-14 87 68 32Q58 90 -18 73L-41 39Z', pink)
        for (const flip of [false, true])
          group(
            0,
            0,
            0,
            () => {
              path('M38 -34Q52 -76 70 -71L65 -47L89 -48L70 -24L92 -14L47 2Z', red)
              line('M43 -13L66 -43M53 -12L74 -19')
              path('M17 22L47 49L45 30L60 33L46 15Z', pink)
            },
            1,
            flip,
          )
        oval(0, -10, 58, 43, '#ffbbce')
        for (const x of [-30, 30]) {
          dot(x, -12, 8)
          dot(x - 2, -15, 3, white)
          oval(x, 2, 10, 5, pink, 0)
        }
        line('M-12 2Q0 14 12 2')
      })
      star(-63, 54)
    },
  ),
  destination(
    'chichen-itza',
    'Kim tự tháp Chichén Itzá',
    '',
    [
      [20.684, -88.568, 6],
      [21.16, -86.85, 24],
    ],
    ({ path, rect, row, sun, line }) => {
      sun(43, -42, 32)
      rect(-28, -62, 56, 35, sand)
      rect(-34, -69, 68, 9, clay)
      rect(-9, -55, 18, 25, ink)
      row(0, 7, 1, (i) => rect(-36 - i * 9, -29 + i * 13, 72 + i * 18, 14, i % 2 ? sand : clay))
      path('M-13 -30H13L32 66H-32Z', white)
      row(0, 9, 1, (i) => line(`M${-12 - i * 2} ${-23 + i * 10}h${24 + i * 4}`, 2))
      line('M-91 66H91')
    },
  ),
  destination(
    'havana',
    'Xe cổ Havana',
    'CU',
    [[23.13, -82.38, 22]],
    ({ palm, sun, path, oval, line, group, a }) => {
      sun(-27, -36, 36)
      palm(43, 24, 1, 0.22)
      group(0, 28 + 2 * a, 0, () => {
        path('M-86 26V-8L-55 -15L-28 -46H22L52 -16Q86 -15 89 13L86 26Z', pink)
        path('M-43 -15L-24 -39H17L42 -15Z', ice)
        line('M-3 -38V-16M-82 3H49M-13 -6H-2')
        oval(75, 1, 10, 8, gold)
        for (const x of [-53, 53]) {
          oval(x, 24, 18, 18, ink)
          oval(x, 24, 10, 10, white, 2)
          oval(x, 24, 5, 5, stone, 0)
        }
      })
    },
  ),
  destination(
    'costa-rica',
    'Con lười Costa Rica',
    'CR',
    [
      [9.93, -84.09, 32],
      [10.31, -84.82, 40],
      [9.39, -84.14, 30],
      [10.59, -85.54, 10],
    ],
    ({ path, oval, group, a, dot, line }) => {
      path('M-91 -52L85 -66L90 -49L-90 -34Z', cocoa)
      path('M30 -61Q45 -92 86 -82Q68 -57 30 -61Z', leaf)
      group(0, -42, 0.055 * a, () => {
        oval(0, 63, 61, 50, cocoa)
        for (const x of [-49, 49]) oval(x, 18, 16, 42, sand)
        oval(0, 67, 51, 43, sand)
        for (const x of [-1, 1])
          group(
            0,
            0,
            0,
            () => {
              path('M13 62Q14 41 44 55L48 78Q29 93 13 62Z', cocoa, 0)
              dot(24, 60, 6)
              dot(22, 58, 2, white)
            },
            1,
            x < 0,
          )
        oval(0, 72, 9, 6, ink)
        line('M-13 83Q0 95 13 83')
      })
    },
  ),
  destination(
    'rio',
    'Cáp treo núi Sugarloaf',
    'BR',
    [[-22.95, -43.17, 24]],
    ({ path, line, group, rect, oval, dot, a, sea }) => {
      path('M-93 49Q-65 12 -62 -31C-59 -83 -12 -75 -9 -24L24 49Z', teal)
      line('M-63 -57L91 -84')
      group(12 + 8 * a, -70 - 1.4 * a, 0, () => {
        line('M0 0V14')
        rect(-23, 13, 46, 32, red)
        rect(-17, 18, 34, 14, sky)
        line('M0 19V32')
      })
      sea(53)
      oval(50, 29, 31, 48, ink)
      oval(38, 18, 21, 32, white, 0)
      path('M43 -7Q-38 -24 -48 18Q-6 7 38 22Z', gold)
      path('M-23 -5Q-39 0 -48 18L-23 13Z', red, 2)
      dot(48, 1, 10, sky)
      dot(48, 1, 6)
    },
  ),
  destination(
    'iguazu',
    'Thác Iguazú',
    '',
    [[-25.695, -54.437, 24]],
    ({ path, palm, sea, line, group, a }) => {
      path('M-91 -26Q-66 -71 -6 -42Q49 -59 89 -35L80 51H-76Z', leaf)
      path('M-81 -22L-24 -38L8 -28L65 -36L70 42H-73Z', sky)
      path('M-81 -20L-36 -32L-49 1L-4 -5L-14 22L26 11L45 33L-70 45ZM72 -33L37 -26L48 1L27 4L40 42H81Z', teal)
      line('M-23 -24L-30 -9M5 -19L0 3M21 -22L19 -9')
      palm(-62, 40, 0.87, -0.1)
      group(0, 3 * a, 0, () => path('M-78 45Q-61 19 -39 36Q-23 14 0 34Q24 11 46 33Q68 25 81 45Z', white))
      sea(46)
    },
  ),
  destination(
    'buenos-aires',
    'Trà mate Buenos Aires',
    'AR',
    [
      [-34.604, -58.382, 22],
      [-34.82, -58.54, 6],
    ],
    ({ path, oval, line, group, a, star }) => {
      path('M-51 -24Q-87 22 -44 62Q0 84 44 62Q87 22 51 -24Z', cocoa)
      path('M-63 6Q0 31 63 6L60 33Q0 57 -60 33Z', sky)
      oval(0, -22, 55, 21, white)
      oval(0, -22, 46, 14, leaf)
      group(12, -20, 0.04 * a, () => path('M-6 0L21 -54L54 -67L57 -57L30 -45L6 3Z', stone))
      line('M-36 -23l13 -3M-14 -17l9 -6M-44 54Q0 70 44 54')
      star(-51, -58)
    },
  ),
  destination(
    'patagonia',
    'Đỉnh Fitz Roy',
    '',
    [
      [-49.27, -73.04, 105],
      [-51, -73, 88],
      [-50.34, -72.27, 38],
    ],
    ({ sun, path, sea, line }) => {
      sun(-22, -39, 36, pink)
      path('M-94 49L-65 -4L-55 11L-39 -48L-27 -28L-9 -79L3 -87L22 -16L37 -55L57 3L65 -9L93 49Z', plum)
      path('M-83 40L-42 -21L-52 17L-9 -60L-23 9L1 -69L10 -8L26 10L37 -40L47 14L74 35Z', ice, 0)
      path('M-92 51L-52 21L0 41L49 22L92 51Z', teal)
      sea(53)
      line('M46 -68q8 -4 13 3q8 -11 15 -6')
    },
  ),
  destination(
    'machu-picchu',
    'Lạc đà llama Machu Picchu',
    'PE',
    [
      [-13.163, -72.545, 9],
      [-12.046, -77.043, 24],
    ],
    ({ path, line, group, a, oval, dot, sun }) => {
      sun(-40, -46, 26)
      path('M-92 36L-53 -25L-41 -14Q-10 -118 12 -50L45 22L79 51Z', teal)
      path('M-87 26L-25 -10L60 42L45 71H-83Z', leaf)
      line('M-84 37L-30 12L21 35M-84 50L-29 27L14 48M-80 63L-33 43L-4 54')
      group(42, 8, 0.04 * a, () => {
        path('M-21 64L-24 4L-34 -52Q-19 -69 -9 -29H12Q15 -66 31 -57L25 6L32 64Z', white)
        oval(0, -6, 32, 30, white)
        dot(-14, -11, 4)
        dot(14, -11, 4)
        oval(0, 4, 16, 12, sand, 2)
        line('M-5 1L0 5L5 1M0 6v4')
        path('M-25 27L27 36V49L-26 41Z', red)
      })
    },
  ),
  destination(
    'cusco',
    'Mũ len Andes ở Cusco',
    '',
    [[-13.52, -71.97, 15]],
    ({ group, path, oval, line, row, a }) => {
      group(0, 0, 0.06 * a, () => {
        oval(0, -75, 17, 17, gold)
        path('M-62 0Q-55 -64 0 -64Q55 -64 62 0L68 53L46 67L27 30H-27L-46 67L-68 53Z', red)
        path('M-60 -14H60L64 18H-64Z', teal)
        row(-45, 4, 30, (x) => path(`M${x} -11l13 13l-13 13l-13 -13Z`, gold, 2))
        line('M-45 -36H45M-54 -24H54M-58 60l-8 17M58 60l8 17', 4)
        oval(-66, 77, 10, 11, blue)
        oval(66, 77, 10, 11, blue)
      })
    },
  ),
  destination(
    'colombia',
    'Cà phê Colombia',
    'CO',
    [
      [4.711, -74.072, 22],
      [10.423, -75.55, 15],
    ],
    ({ path, oval, group, a, line, dot }) => {
      oval(0, 58, 82, 18, sky)
      oval(53, 11, 31, 27, gold)
      oval(53, 11, 18, 15, white)
      path('M-66 -20H48Q53 65 -11 61Q-72 63 -66 -20Z', gold)
      oval(-9, -20, 57, 17, white)
      oval(-9, -18, 47, 11, cocoa, 2)
      group(-18, -41, 0.11 * a, () =>
        path(
          'M-13 0C-50 -16 -3 -22 -18 -46Q14 -31 -5 -17Q-19 -10 -13 0ZM17 1Q4 -11 24 -31Q38 -21 17 1Z',
          ice,
          3,
        ),
      )
      path('M26 49Q37 14 73 29Q61 56 26 49Z', leaf)
      oval(46, 60, 18, 12, cocoa, 3)
      line('M33 62q8 -8 25 -3')
      dot(64, 41, 8, red)
    },
  ),
  destination(
    'easter-island',
    'Tượng moai đảo Phục Sinh',
    'CL',
    [
      [-27.12, -109.35, 25],
      [-33.45, -70.67, 23],
    ],
    ({ path, line, oval, sun }) => {
      sun(41, -32, 35, red)
      path(
        'M-73 68L-65 45L-43 35L-52 -45Q-53 -81 5 -75L32 -65L38 -25L22 1L40 15L23 18L25 43L11 49L49 63L56 76Z',
        stone,
      )
      path('M-49 -46L-23 -63L-12 35L-39 45Z', blue, 0)
      path('M-9 -29L37 -37L40 -24L17 -20L10 8L-6 10L4 -18L-9 -17Z', ice)
      line('M1 32L22 30M-36 -9L-30 20M-6 49L12 49', 4)
      oval(-32, -7, 6, 20, stone, 3)
    },
  ),
  destination(
    'uyuni',
    'Đồng muối Uyuni',
    'BO',
    [[-20.15, -67.48, 95]],
    ({ sun, path, line, group, a, oval }) => {
      sun(20, -39, 31, pink)
      path('M-92 2L-55 -18L-37 -12L-20 -27L12 -9L49 -17L92 2Z', plum)
      path('M-92 2H92L79 54L30 76H-53L-83 48Z', ice)
      path('M-81 6L-48 24L-23 13L-6 21L21 9L45 16L79 6Z', sky, 0)
      group(0, 2 * a, 0, () => {
        oval(19, 32, 25, 5, pink, 0)
        oval(19, 43, 18, 3, pink, 0)
      })
      line('M-80 43L-49 37L-25 51L-32 73M-25 51L10 55L27 73M10 55L40 46L72 57M-49 37L-43 24M40 46L55 25', 2)
    },
  ),
  destination(
    'galapagos',
    'Rùa khổng lồ Galápagos',
    'EC',
    [[-0.65, -90.55, 160]],
    ({ path, oval, group, a, line, dot }) => {
      for (const x of [-52, 13]) oval(x, 43, 16, 24, teal)
      group(47, 18, 0.08 * a, () => {
        path('M-30 -1L-7 -8Q-1 -55 26 -47Q55 -37 42 -13Q35 -3 20 -5Q14 36 -26 32Z', mint)
        dot(23, -30, 5)
        line('M27 -16q6 4 15 -1')
      })
      path('M-90 22Q-76 -56 -21 -56Q28 -56 43 21Q-9 58 -90 22Z', leaf)
      path('M-48 -21L-24 -38L2 -20L-3 9L-38 15Z', teal)
      line('M-48 -21L-69 -24M-24 -38v-17M2 -20L19 -28M-3 9L18 29M-38 15L-53 33')
      path('M-89 20Q-24 40 43 19L39 33Q-18 55 -85 34Z', sand)
    },
  ),
  destination(
    'sydney',
    'Nhà hát Opera Sydney',
    'AU',
    [[-33.857, 151.215, 23]],
    ({ path, sea, sun, line }) => {
      sun(44, -42, 29)
      path('M-66 40Q-65 6 -91 -26Q-44 -30 -11 40Z', ice)
      path('M-34 37Q-42 -32 -76 -67Q-4 -66 32 38Z', white)
      path('M-32 35Q-15 -31 51 -67Q15 -10 22 37Z', ice)
      path('M5 37Q33 -18 86 -23Q63 9 59 37Z', white)
      path('M-39 36Q-24 0 -7 -8L-12 36ZM11 36Q31 8 55 1L32 36Z', sky, 0)
      path('M-85 35H77L89 51H-92Z', clay)
      line('M-57 44H57')
      sea(55, teal)
    },
  ),
  destination(
    'melbourne',
    'Tàu điện Melbourne',
    '',
    [
      [-37.814, 144.96, 22],
      [-38.04, 144.47, 6],
    ],
    ({ group, tram, a, path, star, line }) => {
      path('M-77 20Q-37 -79 69 -52L90 24L51 59L-86 55Z', sand)
      line('M-83 -16V55M-77 12h18M59 -10h22M74 -23v75')
      group(-3, 0, -0.14 + 0.018 * a, () => tram(teal, 0.97))
      star(62, -52)
    },
  ),
  destination(
    'uluru',
    'Kangaroo ở Uluru',
    '',
    [[-25.344, 131.036, 30]],
    ({ sun, path, line, group, a, dot }) => {
      sun(-29, -42, 33)
      path('M-94 42L-78 0L-45 -21L22 -20L52 -6L80 44Z', red)
      line('M-59 0L-70 31M-40 -8L-48 15M-25 -8L-29 8')
      group(15, 5, 0.03 * a, () => {
        path(
          'M-99 60Q-64 44 -43 13Q-34 -3 -10 1L14 -39L10 -72L25 -54L34 -78L38 -52L62 -40L57 -30L34 -29L25 -4L50 16L42 21L19 11Q10 30 -10 33L8 58H35L40 68H-4L-36 39Q-64 63 -99 60Z',
          clay,
        )
        path('M-35 32Q-40 0 -16 10Q0 14 -11 34', sand, 3)
        dot(38, -43, 4)
      })
    },
  ),
  destination(
    'great-barrier-reef',
    'Rạn san hô Great Barrier',
    '',
    [
      [-16.92, 145.78, 95],
      [-19.25, 146.82, 100],
      [-20.27, 148.72, 83],
    ],
    ({ path, oval, line, dot, group, a }) => {
      path(
        'M-65 73V40Q-94 32 -85 -3Q-67 -15 -68 18L-55 24V-5Q-41 -19 -39 -4L-40 42L-20 24Q-7 22 -10 39L-37 70Z',
        pink,
      )
      path('M20 69Q41 8 74 -2L59 42L88 25Q90 60 63 73Z', teal)
      group(5, -18, 0.076 * a, () => {
        path('M-49 0L-83 -30Q-72 0 -83 30Z', red)
        path('M-57 0Q-8 -73 72 -8Q82 1 70 10Q-9 66 -57 0Z', clay)
        path('M-32 -24Q-18 0 -31 21L-14 30Q0 0 -13 -32ZM17 -35Q37 -6 20 30L37 26Q53 0 35 -28Z', white, 3)
        dot(54, -5, 6)
        dot(52, -7, 2, white)
        line('M57 8q6 5 13 0')
      })
      oval(66, -65, 9, 9, sky, 3)
      oval(41, -78, 5, 5, ice, 2)
    },
  ),
  destination(
    'auckland',
    'Thành phố buồm Auckland',
    'NZ',
    [[-36.85, 174.76, 24]],
    ({ path, oval, sea, group, a, line, sun }) => {
      sun(-41, -31, 30)
      path('M-26 43L-16 -85L-6 43Z', stone)
      oval(-16, -36, 20, 8, white)
      group(21, 20, 0.04 * a, () => {
        path('M-74 12H66L44 36H-43Z', blue)
        path('M-5 -68Q-51 -33 -64 4H-5ZM6 -51Q50 -27 56 4H6Z', white)
        path('M-14 -47L-14 -22L-45 -16Z', red, 0)
        line('M0 -78V12')
      })
      sea(55)
    },
  ),
  destination(
    'milford-sound',
    'Vịnh Milford Sound',
    '',
    [
      [-44.67, 167.93, 48],
      [-45.03, 168.66, 42],
    ],
    ({ path, sea, line, group, a, sun }) => {
      sun(18, -30, 30, sand)
      path('M-91 42L-58 -18L-49 -10L-21 -81L-4 -59L22 11L55 -22L88 40Z', teal)
      path('M-21 -81L-4 -59L22 11L5 26L-30 37L-12 -16Z', ink)
      path('M-41 -31L-21 -81L-4 -59L3 -39L-15 -53L-23 -39L-27 -52Z', white)
      path('M-87 -19L-34 37H-87ZM92 -41L31 35H91Z', leaf)
      sea(39)
      group(6 * a, 60, 0, () => {
        path('M-46 -6Q0 3 46 -6L26 9H-26Z', gold)
        line('M-19 15L18 -14', 4)
      })
    },
  ),
  destination(
    'rotorua',
    'Chim kiwi Rotorua',
    '',
    [[-38.14, 176.25, 29]],
    ({ oval, path, line, dot, group, a }) => {
      line('M-37 31L-44 68H-23M-3 32L4 66H24', 7)
      oval(-24, 0, 61, 50, cocoa)
      path('M-75 6Q-57 -26 -32 -22L-45 -8L-21 -10L-45 15L-62 22L-57 9Z', clay, 0)
      group(26, -19, 0.08 * a, () => {
        oval(0, 0, 33, 33, cocoa)
        path('M21 9Q63 22 67 72Q53 36 12 22Z', sand)
        dot(6, -6, 8)
        dot(3, -9, 3, white)
      })
      path('M-76 -33Q-85 -78 -39 -76Q-26 -59 -50 -54Q-43 -70 -61 -60Z', leaf)
    },
  ),
  destination(
    'fiji',
    'Hoa dâm bụt Fiji',
    'FJ',
    [
      [-17.78, 177.44, 92],
      [-18.14, 178.44, 57],
      [-16.65, 179.25, 97],
    ],
    ({ path, flower, group, a, line }) => {
      group(0, 0, 0.045 * a, () => {
        path(
          'M-7 28Q-87 55 -87 -49L-49 -27L-54 -50L-12 -26Q-1 -77 71 -80L55 -46L78 -51Q69 9 22 18Q75 17 86 67Q28 84 -7 28Z',
          teal,
        )
        line('M-69 -31L-13 17L54 -60M23 22L67 57')
        flower(-11, 1, 1.65, red)
        flower(41, 39, 0.82, white)
      })
    },
  ),
  destination(
    'bora-bora',
    'Nhà sàn Bora Bora',
    'PF',
    [
      [-16.5, -151.74, 21],
      [-17.65, -149.44, 36],
      [-17.54, -149.83, 16],
    ],
    ({ sun, path, line, rect, sea, palm }) => {
      sun(44, -48, 24)
      path('M-87 30L-49 -16L-28 -67L-16 -51L-8 -63L31 28Z', teal)
      palm(62, 40, 0.83, 0.11)
      sea(41, '#2cd8ce')
      rect(-44, 1, 76, 43, sand)
      path('M-62 4L-6 -44L51 4Z', clay)
      line('M-37 -5L-12 -30M-12 -5L-5 -23M16 -4L5 -23M-37 43V65M26 43V66M-60 44H53', 4)
      rect(-21, 13, 20, 29, cocoa)
      rect(9, 14, 13, 15, sky)
    },
  ),
  destination(
    'antarctica',
    'Chim cánh cụt Nam Cực',
    '',
    [
      [-90, 0, 2600],
      [-64.8, -62.9, 490],
    ],
    ({ path, bird, star }) => {
      path('M-92 44L-36 25L50 27L92 44L73 71L6 84L-72 71Z', sky)
      path('M-92 44L-36 25L50 27L92 44L15 60Z', ice)
      bird(-29, -13, 1.24)
      bird(39, 11, 0.81)
      star(43, -61, 11, sky)
      star(66, -40, 7, white)
    },
  ),
]
