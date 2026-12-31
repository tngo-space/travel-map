import { useRef, useState } from 'react'
import type { Leg, StorySettings, TripProject } from '../types'
import { decode, encode, modes, sample } from '../data/project'
import { useTrip } from './store'
import { LegForm, Paste, displayDate } from './Editor'
import { Icon, Vehicle } from './Icons'
import { Preview } from './Preview'

function Settings({ settings: s, update }: { settings: StorySettings; update: (s: StorySettings) => void }) {
  return (
    <details className="card">
      <summary>
        <Icon name="settings" />
        Tùy chỉnh video
        <Icon name="down" />
      </summary>
      <div className="grid settings">
        <label>
          Tiêu đề
          <input value={s.title} onChange={(e) => update({ ...s, title: e.target.value })} />
        </label>
        <label>
          Phụ đề
          <input
            placeholder="Thêm lời nhắn"
            value={s.subtitle}
            onChange={(e) => update({ ...s, subtitle: e.target.value })}
          />
        </label>
        <label>
          Bản đồ
          <select
            value={s.theme}
            onChange={(e) => update({ ...s, theme: e.target.value === 'dark' ? 'dark' : 'light' })}
          >
            <option value="light">Sáng</option>
            <option value="dark">Tối</option>
          </select>
        </label>
        <label>
          Thời lượng
          <select value={s.duration} onChange={(e) => update({ ...s, duration: Number(e.target.value) })}>
            {[15, 30, 60].map((d) => (
              <option key={d} value={d}>
                {d} giây
              </option>
            ))}
          </select>
        </label>
        <label>
          Màu đường đi
          <input
            type="color"
            value={s.routeColor}
            onChange={(e) => update({ ...s, routeColor: e.target.value })}
          />
        </label>
        <div>
          {(['showDates', 'showKm'] as const).map((k) => (
            <label className="toggle" key={k}>
              <input
                type="checkbox"
                checked={s[k]}
                onChange={(e) => update({ ...s, [k]: e.target.checked })}
              />
              {k === 'showDates' ? 'Hiện ngày' : 'Hiện số km'}
            </label>
          ))}
        </div>
      </div>
    </details>
  )
}
export function App() {
  const { project, warning, save } = useTrip()
  const { legs, settings } = project
  const [editing, edit] = useState<Leg>()
  const [bulk, paste] = useState(false)
  const [revision, reset] = useState(0)
  const [mobile, preview] = useState(false)
  const [busy, lock] = useState(false)
  const [error, fail] = useState('')
  const file = useRef<HTMLInputElement>(null)
  const form = useRef<HTMLElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const outOfOrder = legs.some((l, i) => i > 0 && l.startDate < legs[i - 1]!.startDate)
  function clear() {
    edit(undefined)
    paste(false)
    reset((v) => v + 1)
    fail('')
  }
  function replace(p: TripProject) {
    if (legs.length && !confirm('Thay thế toàn bộ hành trình hiện tại?')) return
    save(p)
    clear()
  }
  function append(items: Leg[]) {
    save({ ...project, legs: [...legs, ...items] })
    clear()
  }
  function move(index: number, offset: number) {
    const list = legs.slice()
    list.splice(index + offset, 0, ...list.splice(index, 1))
    save({ ...project, legs: list })
  }
  function backup() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([encode(project)], { type: 'application/json' }))
    a.download = 'hanh-trinh.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  return (
    <>
      <div className="workspace">
        <div className="editor" inert={busy || mobile}>
          <header>
            <div className="brand">
              <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden>
                <path d="M2 9 12 4 23 8 34 3V28L23 33 12 29 2 34Z" fill="#ec622e" />
                <path d="M12 4V29L23 33V8Z" fill="#bd421d" />
                <path
                  d="M5 24Q11 12 17 19T30 11"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="3 2"
                />
                <circle cx="29" cy="11" r="3" fill="white" />
              </svg>
              Đi đâu
            </div>
            <nav>
              <button onClick={() => file.current?.click()} title="Nhập bản sao JSON">
                <Icon name="load" />
                Nhập JSON
              </button>
              <button onClick={backup} title="Tải bản sao JSON">
                <Icon name="save" />
                Sao lưu
              </button>
            </nav>
            <input
              hidden
              ref={file}
              type="file"
              accept=".json,application/json"
              onChange={async (e) => {
                const selected = e.target.files?.[0]
                e.target.value = ''
                if (!selected) return
                try {
                  const p = decode(await selected.text())
                  if (!file.current?.closest('[inert]')) replace(p)
                } catch {
                  fail('Không thể nhập. Chọn tệp JSON hợp lệ đã sao lưu từ Đi đâu.')
                }
              }}
            />
          </header>
          {(error || warning) && (
            <p role="alert" className="error">
              {error || warning}
            </p>
          )}
          <main>
            <h1>
              Hành trình của tôi<span>.</span>
            </h1>
            <div className="intro">
              <span>{legs.length ? legs.length + ' chặng đường' : 'Thêm chặng đầu tiên để bắt đầu.'}</span>
              <button className="sample" onClick={() => replace(sample)}>
                <Icon name="spark" />
                Dùng dữ liệu mẫu
              </button>
            </div>
            {outOfOrder && (
              <div role="status" className="warning">
                Các chặng chưa theo thứ tự ngày.{' '}
                <button
                  onClick={() =>
                    save({
                      ...project,
                      legs: legs.slice().sort((a, b) => a.startDate.localeCompare(b.startDate)),
                    })
                  }
                >
                  Sắp xếp theo ngày
                </button>
              </div>
            )}
            {legs.length > 0 && (
              <ol>
                {legs.map((leg, i) => (
                  <li data-leg key={leg.id}>
                    <Vehicle mode={leg.mode} />
                    <div className="leg">
                      <strong>
                        {leg.from.name} → {leg.to.name}
                      </strong>
                      <span>
                        {modes[leg.mode]} · {displayDate(leg.startDate)} – {displayDate(leg.endDate)}
                      </span>
                    </div>
                    <div className="actions">
                      {(['up', 'down', 'edit', 'del'] as const).map((name, j) => (
                        <button
                          key={name}
                          aria-label={['Đưa lên', 'Đưa xuống', 'Sửa', 'Xóa'][j] + ' chặng ' + (i + 1)}
                          disabled={(j === 0 && i === 0) || (j === 1 && i === legs.length - 1)}
                          onClick={() => {
                            if (j <= 1) move(i, j === 0 ? -1 : 1)
                            else if (j === 2) {
                              paste(false)
                              edit(leg)
                              form.current?.scrollIntoView({ block: 'center' })
                              form.current?.focus({ preventScroll: true })
                            } else {
                              save({ ...project, legs: legs.filter((l) => l.id !== leg.id) })
                              if (editing === leg) clear()
                            }
                          }}
                        >
                          <Icon name={name} />
                        </button>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            )}
            <section className="card" ref={form} tabIndex={-1}>
              <div className="row heading">
                <h2>{bulk ? 'Dán nhiều chặng' : editing ? 'Sửa chặng' : 'Chặng mới'}</h2>
                {!editing && (
                  <button onClick={() => paste(!bulk)}>
                    <Icon name={bulk ? 'close' : 'paste'} />
                    {bulk ? 'Đóng' : 'Dán nhiều chặng'}
                  </button>
                )}
              </div>
              {bulk ? (
                <Paste submit={append} />
              ) : (
                <LegForm
                  key={editing?.id ?? 'new-' + revision + '-' + legs.at(-1)?.id}
                  last={legs.at(-1)}
                  leg={editing}
                  submit={(l) => {
                    if (editing) {
                      save({ ...project, legs: legs.map((old) => (old.id === l.id ? l : old)) })
                      clear()
                    } else append([l])
                  }}
                  cancel={clear}
                />
              )}
            </section>
            <Settings settings={settings} update={(s) => save({ ...project, settings: s })} />
            {!warning && (
              <p className="saved">
                <Icon name="check" />
                Tự động lưu trên trình duyệt này
              </p>
            )}
          </main>
        </div>
        <Preview
          project={project}
          mobile={mobile}
          close={() => {
            preview(false)
            requestAnimationFrame(() => opener.current?.focus())
          }}
          busy={busy}
          lock={lock}
        />
      </div>
      {!mobile && (
        <button className="mobile primary" ref={opener} onClick={() => preview(true)}>
          <Icon name="play" />
          Xem trước
        </button>
      )}
    </>
  )
}
