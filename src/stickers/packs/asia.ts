import { extra } from './asia/extra'
import type { StickerDef } from '../types'
import { north } from './asia/north'
import { china } from './asia/china'
import { japan } from './asia/japan'
import { islands } from './asia/islands'
import { mainland } from './asia/mainland'
import { south } from './asia/south'
import { central } from './asia/central'

export const asia: StickerDef[] = [
  ...north,
  ...china,
  ...japan,
  ...islands,
  ...mainland,
  ...south,
  ...central,
  ...extra,
]
