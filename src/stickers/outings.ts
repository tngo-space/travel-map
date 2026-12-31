import { Pen, ink, white, pink, red, gold, teal, sky, blue } from './pen'

export function swordfish(p: Pen, t: number) {
  const wave = Math.sin(t * 2.6)
  p.path('M-77 -47H-67V59H-77ZM67 -47H77V59H67Z', '#aa6444')
  p.path('M-85 50L-68 36L-47 43L-34 28L-10 36L12 27L31 40L47 32L62 44L80 39L87 57H-85Z', sky)
  p.path('M-47 47L-35 30L-15 37L-20 52H-44ZM10 52L13 35L33 30L42 45L39 52Z', '#cef6ff', 2.5)
  p.line('M-35 31L-32 43L-17 38M-32 43L-35 52M14 36L25 43L33 31M25 43L25 51', 2)
  p.path('M-91 52H91L82 80H-82Z', teal)
  p.path('M-88 53H88L85 63H-85Z', white, 3)
  p.line('M-63 70H-28M41 70H65', 3)
  p.group(0, 6 + wave * 2, -0.1 + 0.032 * wave, () => {
    p.path(
      'M-35 2Q-22 -12 -21 -35Q2 -31 16 -6L46 -3Q57 -19 70 -19L63 0L77 16Q59 19 45 6L11 16L9 25L-13 18Z',
      blue,
    )
    p.path('M-94 -5L-53 -10Q-23 -26 6 -14L48 -1Q24 18 -9 21Q-44 23 -54 2Z', '#439fdb')
    p.path('M-49 1Q-8 12 41 1Q-34 36 -49 1Z', '#d2f6ff', 0)
    p.path('M-15 1L8 1L17 17Q-3 16 -15 1Z', blue, 3)
    p.oval(-36, -4, 8, 8, white, 2.5)
    p.dot(-39, -4, 4)
    p.line('M-48 6Q-41 12 -34 8M-24 -10Q-19 -2 -24 7', 2.5)
  })
  for (let j = 0; j < 7; j++) {
    const x = (j - 3) * 24
    p.group(x, -48, 0, () => {
      const dx = (j - 3) * -1.8
      p.path(`M${dx - 11.1} -26H${dx + 11.1}L12 0Q12 12 0 12Q-12 12 -12 0Z`, j % 2 ? white : red, 3.3)
    })
  }
  p.line('M-83 -48H83', 3)
  p.star(47, -17 + wave * 4, 8)
  p.star(-57, 34 - wave * 3, 7, white)
}

export function esports(p: Pen, t: number) {
  const bob = Math.sin(3.6 * t)
  const coral = '#ff594e'
  p.group(-3, 4 * bob, -0.07, () => {
    // Far ear cushion, visible through the open front.
    p.group(50, 22, 0.19, () => {
      p.oval(4, 0, 17, 26, '#364c70')
      p.oval(-3, 0, 12, 23, teal, 3)
      p.oval(-4, 0, 5, 14, ink, 0)
    })

    // The shell curves behind the headset and ends high over the brow.
    p.path(
      'M-70 34C-94 -24 -55 -77 3 -77C47 -77 76 -42 76 -5Q74 5 66 6Q22 -7 -4 12L-26 50Q-58 57 -70 34Z',
      coral,
    )
    p.path('M-72 -10Q-68 26 -36 21L-24 45Q-77 60 -72 -10Z', '#d73744', 0)
    p.path('M-14 -75Q2 -79 13 -74Q48 -59 54 -19L35 -17Q28 -60 -14 -75Z', '#fff4cf', 0)
    p.path('M-58 -39Q-48 -59 -23 -65Q-17 -65 -21 -59Q-41 -52 -53 -36Q-61 -31 -58 -39Z', '#ffb19d', 0)
    p.path('M-34 -50L-26 -38L-11 -39L-20 -27L-15 -13L-30 -18L-42 -9L-42 -25L-54 -34L-39 -37Z', gold, 3)
    p.path('M-34 -43L-30 -33L-45 -33L-36 -35Z', white, 0)

    // Raised bubble visor. The stripe and shell show through the tinted lens.
    p.path('M-10 -16C13 -43 49 -56 73 -45Q91 -34 87 -7Q85 6 78 10Q44 -4 8 5Q-6 4 -10 -16Z', '#21d6c9cc')
    p.path('M-4 -15Q29 -45 62 -44Q30 -36 7 -5Z', '#a8fff3', 0)
    p.path('M9 1Q48 -12 78 5L84 -8Q48 -20 9 1Z', '#067e91', 0)
    const sweep = (1 - Math.cos(4.5 * t)) / 2
    p.group(21 + 48 * sweep, -18 - 7 * Math.sin(Math.PI * sweep), 0.38, () => {
      p.path('M-4 -10Q-1 -14 3 -11L3 9Q-1 13 -4 10Z', '#ffffffd9', 0)
      p.path('M7 -10H10V4H7Z', white, 0)
    })
    p.oval(-6, -7, 8, 8, ink, 3)
    p.dot(-6, -7, 4, teal)

    // Near earcup, padded ring and flexible boom.
    p.group(-39, 24, -0.23, () => {
      p.oval(7, 1, 30, 35, teal)
      p.oval(-3, 0, 26, 32, '#344c72')
      p.oval(-5, 0, 18, 23, ink, 2)
      p.oval(-6, 0, 12, 16, teal, 0)
      p.path('M-14 -4Q-11 -15 -4 -12Q-11 -7 -11 -1Z', '#96fff1', 0)
    })
    p.line('M-36 37Q-24 73 13 62', 8)
    p.group(19, 61, -0.22, () => {
      p.path('M-13 -7Q-11 -13 6 -11Q16 -10 16 0Q16 11 4 11Q-15 12 -13 -7Z', '#344c72', 4)
      p.path('M3 -7Q12 -7 12 0Q12 7 3 7Z', teal, 0)
    })
  })
  for (const [x, y, angle, color] of [
    [-78, -54, -0.6, sky],
    [59, -73, 0.48, gold],
    [-82, 56, 0.6, pink],
    [73, 61, 0.7, coral],
    [-38, 79, -0.4, gold],
  ] as const) {
    const drift = Math.sin(t * 3 + x)
    p.group(x + 2 * drift, y + 5 * Math.cos(t * 3 + x), angle + 0.32 * drift, () =>
      p.path('M-4 -7H4V7H-4Z', color, 2.5),
    )
  }
  p.star(86, -60 + 3 * bob, 7, white)
}

export function paraglider(p: Pen, t: number) {
  const sway = Math.sin(2 * t)
  p.group(0, -12, 0.095 * sway, () => {
    for (const x of [-83, -53, -24, 22, 53, 83])
      p.line(`M${x} ${-42 + Math.abs(x) * 0.46}L${x < 0 ? -12 : 12} 58`, 2.4)
    p.path('M-91 2C-86 -96 86 -96 91 2Q87 18 76 9Q13 -48 -76 9Q-87 18 -91 2Z', red)
    p.path('M-72 5Q-66 -38 -42 -61Q-23 -70 0 -70Q-18 -47 -21 -18Q-47 -13 -72 5Z', gold, 3)
    p.path('M-21 -18Q-19 -46 0 -70Q20 -70 39 -63Q16 -45 17 -19Q-3 -22 -21 -18Z', teal, 3)
    p.path('M17 -19Q16 -45 39 -63Q55 -57 67 -45Q49 -30 51 -7L17 -19Z', sky, 3)
    p.line('M-86 6Q-79 -37 -60 -49M79 8Q76 -17 81 -24', 2.5)
    p.group(0, 53, -0.19 * sway, () => {
      p.path('M-16 -5Q-28 23 -6 31Q8 36 22 24L15 12L6 16L4 1Z', '#405883')
      p.path('M-11 -5L-26 -18L-22 -24L-3 -12L19 -25L24 -19L8 -3L15 14L-10 19Z', gold)
      p.path('M-8 13L19 13L33 26L28 33L15 25H-4Z', ink)
      p.oval(-1, -19, 13, 14, white)
      p.path('M-7 -24H12Q17 -18 11 -14H-4Z', teal, 2.5)
    })
  })
}
