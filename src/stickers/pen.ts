export const ink = '#172d47',
  white = '#fffdf5',
  pink = '#ff8da7',
  red = '#f4513d',
  gold = '#ffbf38',
  teal = '#18b5a5',
  sky = '#94e4ff',
  blue = '#407aca'
export const tau = 2 * Math.PI

// Keep the silhouette separate so all the details share one die-cut edge.
export class Pen {
  private outline = new Path2D()
  private layers: [Path2D, string, number][] = []
  private matrix = new DOMMatrix()
  group(x: number, y: number, angle: number, draw: () => void, scale = 1, flip = false) {
    const prev = this.matrix
    this.matrix = prev
      .translate(x, y)
      .rotate((angle * 180) / Math.PI)
      .scale(flip ? -scale : scale, scale)
    draw()
    this.matrix = prev
  }
  path(d: string | Path2D, fill: string, width = 4) {
    const p = new Path2D()
    p.addPath(typeof d === 'string' ? new Path2D(d) : d, this.matrix)
    this.layers.push([p, fill, width])
    if (width) this.outline.addPath(p)
  }
  oval(x: number, y: number, rx: number, ry: number, fill: string, width = 4) {
    const p = new Path2D()
    p.ellipse(x, y, rx, ry, 0, 0, tau)
    this.path(p, fill, width)
  }
  dot(x: number, y: number, r: number, fill = ink) {
    this.oval(x, y, r, r, fill, 0)
  }
  line(d: string, width = 3) {
    this.path(d, '', width)
  }
  star(x: number, y: number, r: number, color = gold) {
    this.group(
      x,
      y,
      0,
      () => this.path('M0 -10Q2 -2 9 0Q2 2 0 10Q-2 2 -9 0Q-2 -2 0 -10Z', color, 2.5),
      r / 10,
    )
  }
  paint(ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D) {
    ctx.lineJoin = ctx.lineCap = 'round'
    ctx.lineWidth = 13
    ctx.strokeStyle = 'white'
    ctx.stroke(this.outline)
    for (const [p, fill, width] of this.layers) {
      if (fill) {
        ctx.fillStyle = fill
        ctx.fill(p)
      }
      if (width) {
        ctx.lineWidth = width
        ctx.strokeStyle = ink
        ctx.stroke(p)
      }
    }
  }
}
