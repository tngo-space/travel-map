import { useEffect, useRef, useState } from 'react'
import { fold, placeIndex } from '../data/places'
import { stickerFor } from '../engine/matching'
import { drawSticker, stickerById, stickers } from '../stickers'
import type { Place } from '../types'
import { Icon } from './Icons'
import './StickerPicker.css'

const keywords = new Map<string, string[]>()
for (const {place,keys} of placeIndex) {
  const id = stickerFor(place)
  if (id) keywords.set(id, [...(keywords.get(id) ?? []), ...keys])
}
const catalogue = stickers.map(({ id, label }) => ({
  id, label, text: fold([label, id.replaceAll('-', ' '), ...(keywords.get(id) ?? [])].join(' ')),
}))

function Thumbnail({ id, size }: { id: string; size: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      const ctx = canvas.getContext('2d')!
      ctx.clearRect(0, 0, size * 2, size * 2)
      drawSticker(ctx, id, size, size, size * 1.9, .8)
      observer.disconnect()
    }, { rootMargin: '100px' })
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [id, size])
  return <canvas ref={ref} aria-hidden width={size * 2} height={size * 2} style={{ width: size, height: size }} />
}

interface Props {
  to?: Place
  value?: string
  onChange: (id?: string) => void
  open: boolean
  toggle: (open: boolean) => void
}
export default function StickerPicker({ to, value, onChange, open, toggle }: Props) {
  const auto = to && stickerById.get(stickerFor(to) ?? '')
  const selected = value === 'none' || stickerById.has(value ?? '') ? value : undefined
  const manual = selected && stickerById.get(selected)
  const preview = selected ? manual : auto
  const automatic = auto ? 'Tự động · ' + auto.label : 'Tự động'
  const trigger = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const term = fold(query)
  const results = catalogue.filter(item => item.text.includes(term))
  useEffect(() => {
    if (open) {
      dialog.current?.showModal()
      dialog.current?.querySelector('input')?.focus()
    }
  }, [open])
  function choose(id?: string) {
    onChange(id)
    dialog.current?.close()
  }
  return (
    <>
      <button ref={trigger} type="button" aria-haspopup="dialog" aria-labelledby="sticker-label sticker-value" onClick={() => toggle(true)}>
        {preview ? <Thumbnail key={preview.id} id={preview.id} size={36} /> : <Icon name={selected ? 'close' : 'spark'} />}
        <span id="sticker-value">{selected === 'none' ? 'Không hiện' : manual ? manual.label : automatic}</span>
        <Icon name="down" />
      </button>
      {open && (
        <dialog className="sticker-dialog" ref={dialog} aria-labelledby="sticker-title"
          onClose={() => {
            setQuery('')
            toggle(false)
            trigger.current?.focus()
          }}>
          <div className="sticker-header">
            <h2 id="sticker-title">Hình khi đến nơi</h2>
            <button aria-label="Đóng" type="button" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
          </div>
          <div className="sticker-options">
            <button type="button" aria-pressed={!selected} onClick={() => choose()}>
              {auto ? <Thumbnail key={auto.id} id={auto.id} size={32} /> : <Icon name="spark" />}
              {automatic}
            </button>
            <button type="button" aria-pressed={selected === 'none'} onClick={() => choose('none')}>Không hiện</button>
          </div>
          <input type="text" aria-label="Tìm hình" placeholder="Tìm theo tên hình hoặc địa điểm" value={query}
            onChange={e => {
              setQuery(e.target.value)
              grid.current!.scrollTop = 0
            }}
            onKeyDown={e => {
              if (e.key !== 'Enter' && e.key !== 'ArrowDown') return
              e.preventDefault()
              if (e.key === 'Enter' && results.length === 1) choose(results[0]!.id)
              else grid.current?.querySelector('button')?.focus()
            }}
          />
          <div className="sticker-grid" ref={grid} role="group" aria-label="Chọn hình"
            onKeyDown={e => {
              const buttons = Array.from(e.currentTarget.querySelectorAll('button'))
              const index = buttons.indexOf(e.target as HTMLButtonElement)
              const columns = getComputedStyle(e.currentTarget).gridTemplateColumns.split(' ').length
              const next: Record<string,number> = {
                ArrowLeft:index-1, ArrowRight:index+1, ArrowUp:index-columns, ArrowDown:index+columns,
                Home:0, End:buttons.length-1,
              }
              if (next[e.key] === undefined) return
              e.preventDefault()
              buttons[next[e.key]!]?.focus()
            }}>
            {results.map(({id,label}) => (
              <button key={id} type="button" aria-pressed={selected === id} onClick={() => choose(id)}>
                <Thumbnail id={id} size={66} />
                {label}
              </button>
            ))}
            {!results.length && <p role="status">Không tìm thấy hình phù hợp.</p>}
          </div>
        </dialog>
      )}
    </>
  )
}
