import type { Pen } from './pen'

/** One destination sticker. Shared contract: ask the coordinator before changing it. */
export interface StickerDef {
  /** Unique kebab-case id, stable forever: it is saved in users' trips. */
  id: string
  /** Vietnamese name shown in the sticker picker, e.g. "Đèn trời Chiang Mai". */
  label: string
  /** Places that trigger it. The smallest matching radius wins. */
  spots: { lat: number; lng: number; km: number }[]
  /** ISO 3166-1 alpha-2. Also the fallback for the rest of this country. At most one sticker per country. */
  country?: string
  /** Draws within about ±95 units around (0, 0). t = seconds since it appeared. Pure. */
  draw: (pen: Pen, t: number) => void
}
