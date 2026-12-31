import { useEffect, useRef, useState } from 'react'
import type { StoryRenderer, TripProject } from '../types'
import { Icon } from './Icons'
const clock = (t: number) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')

function Postcard() {
  return (
    <svg viewBox="0 0 320 570" className="postcard" aria-hidden>
      <rect width="320" height="570" fill="#f8eacb" />
      <circle cx="208" cy="309" r="75" fill="#ff9960" />
      <path
        d="M-10 266Q56 226 100 263T225 193"
        stroke="#9c583c"
        strokeWidth="2"
        strokeDasharray="6 6"
        fill="none"
      />
      <path d="m204 195 43-27-18 43-5-16-13-2 24-17-26 14z" fill="#154b48" />
      <path d="M0 387 59 322 91 339 144 281 230 380 320 300V570H0" fill="#88b5a2" />
      <path d="m110 318 34-37 38 44-30-17-11 8-8-8Z" fill="#fff4dc" />
      <path d="M0 324 136 414 270 336 320 370V570H0" fill="#40887c" />
      <path d="M0 405H320V570H0" fill="#94c9bb" />
      <path d="M96 414h102l-59 8h84l-114 11 41-12zM114 448h85l-100 9z" fill="#fff1c8" />
      <path d="M0 360Q51 407 126 427L0 438ZM320 383Q283 435 200 454L320 481Z" fill="#165951" />
      <path d="M0 445Q53 479 187 509L320 481V570H0Z" fill="#113f3b" />
      {[
        [18, 370, 1.3],
        [51, 414, 0.85],
        [286, 392, 1.1],
        [250, 430, 0.65],
        [300, 451, 1.5],
        [82, 464, 0.9],
      ].map(([x, y, s], i) => (
        <path
          key={i}
          transform={'translate(' + x + ' ' + y + ') scale(' + s + ')'}
          d="M0 -45 -16 -8 -8 -11 -23 15 -4 12 -4 28 4 28 4 12 23 15 8 -11 16 -8Z"
          fill="#113f3b"
        />
      ))}
    </svg>
  )
}
type Props = {
  project: TripProject
  mobile: boolean
  close: () => void
  busy: boolean
  lock: (b: boolean) => void
}
export function Preview({ project, mobile, close, busy, lock }: Props) {
  const { duration, title } = project.settings
  const hasLegs = project.legs.length > 0
  const host = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLElement>(null)
  const [renderer, setRenderer] = useState<StoryRenderer>()
  const [loaded, load] = useState<TripProject>()
  const [attempt, retry] = useState(0)
  const [problem, problemSet] = useState('')
  const [playing, play] = useState(false)
  const [time, seek] = useState(0)
  const [progress, report] = useState(0)
  const [failure, fail] = useState('')
  const [output, finish] = useState<{ file: File; url: string }>()
  const job = useRef<AbortController | null>(null)
  const ready = hasLegs && loaded === project && !problem
  useEffect(() => {
    if (mobile) panel.current?.focus()
  }, [mobile])
  useEffect(() => {
    problemSet('')
    if (!hasLegs) return
    let disposed = false,
      instance: StoryRenderer | undefined
    const timer = setTimeout(() => {
      import('../engine')
        .then(({ createStoryRenderer }) => (disposed ? undefined : createStoryRenderer()))
        .then((r) => {
          if (!r) return
          if (disposed) {
            r.dispose()
            return
          }
          instance = r
          host.current?.replaceChildren(r.canvas)
          setRenderer(r)
        })
        .catch(() => {
          if (!disposed) problemSet('Không thể mở bản đồ. Kiểm tra WebGL và dữ liệu bản đồ.')
        })
    }, 50)
    return () => {
      clearTimeout(timer)
      disposed = true
      job.current?.abort()
      instance?.canvas.remove()
      instance?.dispose()
      setRenderer(undefined)
    }
  }, [attempt, hasLegs])
  useEffect(() => {
    play(false)
    seek(0)
    load(undefined)
    finish(undefined)
    fail('')
    if (!renderer || !hasLegs) return
    problemSet('')
    let current = true
    const timer = setTimeout(async () => {
      try {
        await renderer.setProject(project)
        if (current) {
          renderer.drawAt(0)
          load(project)
        }
      } catch {
        if (current) problemSet('Không tải được hành trình. Kiểm tra kết nối và dữ liệu bản đồ.')
      }
    }, 250)
    return () => {
      current = false
      clearTimeout(timer)
    }
  }, [project, renderer, hasLegs, attempt])
  useEffect(
    () => () => {
      if (output) URL.revokeObjectURL(output.url)
    },
    [output],
  )
  function draw(t: number) {
    try {
      renderer?.drawAt(t)
      seek(t)
    } catch {
      play(false)
      problemSet('Không thể vẽ bản đồ.')
    }
  }
  useEffect(() => {
    if (!playing || !renderer || !ready || busy) return
    const start = performance.now() - time * 1000
    let frame: number
    function tick(now: number) {
      const t = Math.min(duration, Math.max(0, (now - start) / 1000))
      draw(t)
      if (t >= duration) play(false)
      else frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, renderer, ready, busy, duration])
  async function generate() {
    if (!renderer || !ready || job.current) return
    play(false)
    lock(true)
    report(0)
    fail('')
    const controller = new AbortController()
    job.current = controller
    try {
      const { exportSupport, exportVideo } = await import('../export')
      controller.signal.throwIfAborted()
      const support = await exportSupport()
      controller.signal.throwIfAborted()
      if (!support.supported) {
        fail(support.reason || 'Trình duyệt không hỗ trợ xuất video.')
        return
      }
      const result = await exportVideo(renderer, {
        signal: controller.signal,
        onProgress: (n) => report(Math.floor(n * 100)),
      })
      controller.signal.throwIfAborted()
      const name =
        title
          .replace(/[\\/:*?"<>|]/g, '-')
          .trim()
          .slice(0, 120) || 'hanh-trinh'
      const file = new File([result.blob], name + '.' + result.extension, { type: result.mimeType })
      finish({ file, url: URL.createObjectURL(file) })
    } catch {
      if (!controller.signal.aborted) fail('Không thể tạo video. Hãy thử lại hoặc giảm thời lượng.')
    } finally {
      job.current = null
      lock(false)
      if (renderer.canvas.isConnected) draw(time)
    }
  }
  return (
    <aside
      ref={panel}
      tabIndex={-1}
      className={mobile ? 'visible' : ''}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && mobile && !busy) {
          play(false)
          close()
        }
      }}
    >
      <div className="studio">
        <div className="row preview-title">
          <h2>Xem trước</h2>
          {mobile ? (
            <button
              disabled={busy}
              onClick={() => {
                play(false)
                close()
              }}
            >
              <Icon name="close" />
              Đóng
            </button>
          ) : (
            <span>9:16 · {duration} giây</span>
          )}
        </div>
        <div className="phone">
          <div ref={host} hidden={!ready || !!output} />
          {output ? (
            <video src={output.url} controls playsInline />
          ) : !hasLegs ? (
            <>
              <Postcard />
              <div className="empty">
                <b>Chuyến đi của bạn</b>
                <p>
                  Thêm một chặng để xem
                  <br />
                  hành trình trên bản đồ.
                </p>
              </div>
            </>
          ) : (
            !ready && (
              <div className="message" role="status">
                {problem || 'Đang tải bản đồ…'}
                {problem && <button onClick={() => retry(attempt + 1)}>Thử lại</button>}
              </div>
            )
          )}
        </div>
        {failure && (
          <p className="error" role="alert">
            {failure}
          </p>
        )}
        {output ? (
          <div className="output">
            <a className="primary" href={output.url} download={output.file.name}>
              <Icon name="save" />
              Lưu video
            </a>
            {navigator.canShare?.({ files: [output.file] }) && (
              <button
                onClick={() =>
                  navigator.share({ files: [output.file] }).catch((e) => {
                    if (e.name !== 'AbortError') fail('Không thể chia sẻ. Hãy lưu video trước.')
                  })
                }
              >
                Chia sẻ
              </button>
            )}
            <button
              onClick={() => {
                finish(undefined)
                fail('')
              }}
            >
              Quay lại
            </button>
          </div>
        ) : busy ? (
          <div role="status" className="row progress">
            Đang tạo · {progress}%<progress max={100} value={progress} />
            <button onClick={() => job.current?.abort()}>Hủy</button>
          </div>
        ) : (
          <>
            <div className="row controls">
              <button
                disabled={!ready}
                aria-label={playing ? 'Tạm dừng' : 'Phát'}
                onClick={() => {
                  if (time >= duration) seek(0)
                  play(!playing)
                }}
              >
                <Icon name={playing ? 'pause' : 'play'} />
              </button>
              <input
                aria-label="Vị trí phát"
                type="range"
                min={0}
                max={duration}
                step={0.01}
                value={time}
                disabled={!ready}
                onChange={(e) => {
                  play(false)
                  draw(Number(e.target.value))
                }}
              />
              <span>
                {clock(time)} / {clock(duration)}
              </span>
            </div>
            <button className="primary export" disabled={!ready} onClick={generate}>
              <Icon name="film" />
              {failure ? 'Thử lại' : 'Tạo video'}
            </button>
          </>
        )}
      </div>
    </aside>
  )
}
