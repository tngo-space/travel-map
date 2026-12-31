import { Pen, ink, white, red, gold, teal, sky, blue } from './pen'

export function camera(p: Pen, t: number) {
  const flash = Math.max(0, 1 - Math.abs(t - 0.24) / 0.15)
  const progress = Math.min(1, Math.max(0, (t - 0.26) / 0.34))
  const slide = progress * progress * (3 - 2 * progress)
  p.group(0, -4, -0.09 + 0.06 * Math.sin(4 * t), () => {
    // The camera masks the instant print until the shutter fires.
    p.group(25, 4 + 62 * slide, 0.14, () => {
      p.path('M-32 -32H32V34H-32Z', white)
      p.path('M-26 -26H26V22H-26Z', sky, 2.5)
      p.dot(13, -8, 7, gold)
      p.path('M-25 5L-9 -10L5 7L16 0L25 10V21H-25Z', blue, 0)
      p.path('M-25 13Q-9 7 2 14Q14 17 25 12V21H-25Z', teal, 0)
      p.line('M-14 17H-6M7 18H14', 2)
    })
    p.path('M-66 -45V-55Q-66 -60 -60 -60H-43Q-38 -60 -38 -55V-45Z', red)
    p.path(
      'M-82 -28Q-82 -46 -64 -46H-31L-22 -61Q-20 -65 -14 -65H14Q20 -65 22 -61L31 -46H64Q82 -46 82 -28V32Q82 49 65 49H-65Q-82 49 -82 32Z',
      white,
    )
    p.path('M-82 -16H82V32Q82 49 65 49H-65Q-82 49 -82 32Z', teal)
    p.path('M-80 24Q-75 38 -63 38H63Q75 38 80 24V32Q80 47 65 47H-65Q-80 47 -80 32Z', '#11887e', 0)
    p.path('M-15 -54H15V-40H-15Z', ink, 3)
    p.path('M-11 -51H5L-2 -44H-11Z', sky, 0)
    p.path('M39 -39H70V-24H39Z', flash ? white : gold, 3)
    p.oval(-58, -31, 6, 6, red, 3)
    p.line('M-66 -1V22M-56 -1V22M-46 -1V22', 3)
    p.oval(0, 1, 39, 39, white)
    p.oval(0, 1, 32, 32, '#415777', 3)
    p.oval(0, 1, 23, 23, ink, 3)
    p.path('M-19 4Q-4 20 18 -3Q15 17 1 19Q-14 19 -19 4Z', blue, 0)
    p.dot(-8, -8, 8, white)
    p.dot(9, 2, 4, sky)
    p.dot(59, 6, 8, gold)
    p.star(-75, 54, 12)
    p.star(-51, 70, 7, sky)
    if (flash > 0) {
      p.group(
        55,
        -32,
        0,
        () => {
          p.path(
            'M0 -48L7 -18L26 -29L18 -9L41 0L16 6L24 25L6 16L0 38L-7 15L-25 27L-17 6L-40 0L-16 -7L-24 -28L-6 -16Z',
            gold,
            3,
          )
          p.path('M0 -29L6 -6L27 0L5 5L0 24L-5 5L-26 0L-5 -5Z', white, 0)
        },
        Math.sin((flash * Math.PI) / 2),
      )
    }
  })
}
