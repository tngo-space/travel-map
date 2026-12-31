import { lazy, Suspense, useState } from 'react'
import type { Leg, Place, TravelMode } from '../types'
import { modeKeys, modes, validDate, example, parseLines } from '../data/project'
import { PlaceField } from './PlaceField'
import { Icon, Vehicle } from './Icons'

const StickerPicker = lazy(() => import('./StickerPicker'))

export const displayDate = (iso: string) => iso.split('-').reverse().join('/')
export function LegForm({
  leg,
  last,
  submit,
  cancel,
}: {
  leg?: Leg
  last?: Leg
  submit: (l: Leg) => void
  cancel: () => void
}) {
  const [from, origin] = useState<Place | undefined>(leg?.from ?? last?.to)
  const [to, destination] = useState(leg?.to)
  const [startDate, start] = useState(leg?.startDate ?? last?.endDate ?? '')
  const [endDate, end] = useState(leg?.endDate ?? '')
  const [mode, setMode] = useState<TravelMode>(leg?.mode ?? 'plane')
  const [sticker, setSticker] = useState(leg?.sticker)
  const [picking, setPicking] = useState(false)
  const [attempted, attempt] = useState(false)
  const reversed = !!endDate && endDate < startDate
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        attempt(true)
        if (!from || !to || !validDate(startDate) || !validDate(endDate) || reversed) {
          const form = e.currentTarget
          requestAnimationFrame(() => form.querySelector<HTMLInputElement>('[aria-invalid=true]')?.focus())
          return
        }
        submit({ id: leg?.id ?? crypto.randomUUID(), from, to, startDate, endDate, mode, ...(sticker && { sticker }) })
      }}
    >
      <div className="grid">
        <PlaceField label="Điểm đi" value={from} onChange={origin} invalid={attempted && !from} />
        <PlaceField label="Điểm đến" value={to} onChange={destination} invalid={attempted && !to} />
        <label>
          Ngày bắt đầu
          <input
            type="date"
            value={startDate}
            onChange={(e) => start(e.target.value)}
            aria-invalid={attempted && !validDate(startDate)}
          />
          {attempted && !validDate(startDate) && <small>Chọn ngày bắt đầu hợp lệ.</small>}
        </label>
        <label>
          Ngày kết thúc
          <input
            type="date"
            value={endDate}
            onChange={(e) => end(e.target.value)}
            aria-invalid={reversed || (attempted && !validDate(endDate))}
          />
          {reversed ? (
            <small>Ngày kết thúc phải từ ngày bắt đầu trở đi.</small>
          ) : (
            attempted && !validDate(endDate) && <small>Chọn ngày kết thúc hợp lệ.</small>
          )}
        </label>
      </div>
      <fieldset className="modes">
        <legend>Phương tiện</legend>
        {modeKeys.map((m) => (
          <label key={m}>
            <input className="sr" type="radio" name="mode" checked={mode === m} onChange={() => setMode(m)} />
            <Vehicle mode={m} />
            {modes[m]}
          </label>
        ))}
      </fieldset>
      <div className="sticker-field">
        <span id="sticker-label">Hình khi đến nơi</span>
        <Suspense fallback={<button type="button" disabled>Đang tải…</button>}>
          {to || picking || sticker ? (
            <StickerPicker to={to} value={sticker} onChange={setSticker} open={picking} toggle={setPicking} />
          ) : (
            <button type="button" aria-haspopup="dialog" aria-labelledby="sticker-label sticker-empty" onClick={() => setPicking(true)}>
              <Icon name="spark" /><span id="sticker-empty">Tự động</span><Icon name="down" />
            </button>
          )}
        </Suspense>
      </div>
      <div className="row">
        {leg && (
          <button type="button" onClick={cancel}>
            Hủy
          </button>
        )}
        <button className="primary">
          <Icon name={leg ? 'check' : 'plus'} />
          {leg ? 'Lưu thay đổi' : 'Thêm chặng'}
        </button>
      </div>
    </form>
  )
}
export function Paste({ submit }: { submit: (legs: Leg[]) => void }) {
  const [text, set] = useState('')
  const rows = parseLines(text)
  return (
    <div className="paste">
      <label>
        Mỗi dòng một chặng
        <textarea rows={4} placeholder={example} value={text} onChange={(e) => set(e.target.value)} />
      </label>
      <p>Ví dụ — {example}</p>
      <p>{Object.values(modes).join(' · ')}</p>
      <div aria-live="polite">
        {rows.map(({ line, error, leg }) => (
          <p key={line} className={error ? 'error' : ''}>
            Dòng {line} ·{' '}
            {leg
              ? leg.from.name +
                ' (' +
                leg.from.country +
                ') → ' +
                leg.to.name +
                ' (' +
                leg.to.country +
                ') · ' +
                displayDate(leg.startDate) +
                ' – ' +
                displayDate(leg.endDate) +
                ' · ' +
                modes[leg.mode]
              : error}
          </p>
        ))}
      </div>
      <button
        className="primary"
        disabled={!rows.length || rows.some((r) => r.error)}
        onClick={() => submit(rows.map((row) => ({ ...row.leg!, id: crypto.randomUUID() })))}
      >
        Thêm {rows.length} chặng
      </button>
    </div>
  )
}
