import { useEffect, useId, useState } from 'react'
import { search, photonPlaces } from '../data/places'
import type { Place } from '../types'

export function PlaceField({
  label,
  value,
  onChange,
  invalid,
}: {
  label: string
  value?: Place
  onChange: (p?: Place) => void
  invalid: boolean
}) {
  const id = useId()
  const [query, setQuery] = useState(value?.name ?? '')
  const [focused, focus] = useState(false)
  const [active, highlight] = useState(-1)
  const [remote, setRemote] = useState<Place[]>([])
  const [status, setStatus] = useState('')
  const local = search(query)
  const open = focused && !value && !!query.trim()
  const results = [
    ...local,
    ...remote.filter(
      (p) => !local.some((l) => l.name === p.name && Math.hypot(l.lng - p.lng, l.lat - p.lat) < 0.2),
    ),
  ]
  useEffect(() => {
    if (!open || query.trim().length < 2) return
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          'https://photon.komoot.io/api/?limit=5&q=' + encodeURIComponent(query.trim()),
          { signal: controller.signal },
        )
        if (!response.ok) throw Error()
        const places = photonPlaces(await response.json())
        if (!controller.signal.aborted) {
          setRemote(places)
          setStatus('')
        }
      } catch {
        if (!controller.signal.aborted)
          setStatus('Không kết nối được Photon. Chỉ tìm trong danh sách có sẵn.')
      }
    }, 300)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query, open])
  useEffect(() => {
    if (open && active >= 0) document.getElementById(id + active)?.scrollIntoView({ block: 'nearest' })
  }, [active, open, id])
  function choose(p: Place) {
    onChange(p)
    setQuery(p.name)
    focus(false)
    highlight(-1)
  }
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        autoComplete="off"
        role="combobox"
        aria-expanded={open}
        aria-controls={id + 'list'}
        aria-autocomplete="list"
        aria-activedescendant={open && results[active] ? id + active : undefined}
        aria-invalid={invalid}
        aria-describedby={invalid ? id + 'err' : undefined}
        placeholder="Tìm địa điểm"
        value={query}
        onFocus={(e) => {
          focus(true)
          e.target.select()
        }}
        onBlur={() => {
          focus(false)
          highlight(-1)
        }}
        onChange={(e) => {
          setQuery(e.target.value)
          focus(true)
          onChange()
          highlight(-1)
          setRemote([])
          setStatus(e.target.value.trim().length >= 2 ? 'Đang tìm thêm…' : '')
        }}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return
          if (e.key === 'Escape') {
            focus(false)
            highlight(-1)
          }
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault()
            focus(true)
            if (results.length)
              highlight(
                e.key === 'ArrowDown'
                  ? (active + 1) % results.length
                  : active <= 0
                    ? results.length - 1
                    : active - 1,
              )
          }
          if (open && active >= 0 && (e.key === 'Home' || e.key === 'End')) {
            e.preventDefault()
            highlight(e.key === 'Home' ? 0 : results.length - 1)
          }
          if (open && e.key === 'Enter') {
            e.preventDefault()
            if (results[active]) choose(results[active])
          }
        }}
      />
      {invalid && <small id={id + 'err'}>Chọn địa điểm trong danh sách.</small>}
      <div hidden={!open} className="popup">
        <div role="listbox" aria-label={label} id={id + 'list'}>
          {results.map((p, i) => (
            <div
              role="option"
              aria-selected={i === active}
              key={i}
              id={id + i}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(p)}
            >
              {p.name}{' '}
              <span>
                {p.country} {i >= local.length && '· ' + p.lat.toFixed(3) + ', ' + p.lng.toFixed(3)}
              </span>
            </div>
          ))}
        </div>
        {open && (status || !results.length) && (
          <div className="hint">{status || 'Không có kết quả. Thử tên khác.'}</div>
        )}
      </div>
      <span className="sr" role="status">
        {open && results.length + ' kết quả. ' + status}
      </span>
    </div>
  )
}
