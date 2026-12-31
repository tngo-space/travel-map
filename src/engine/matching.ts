import { fold } from '../data/places'
import { stickerById, stickers } from '../stickers'
import type { StickerDef } from '../stickers/types'
import type { Leg, Place } from '../types'

type Location = Omit<Place, 'name'>
type Spot = StickerDef['spots'][number]
const aliases = new Map(Object.entries({
  anh:'GB', uk:'GB', england:'GB', 'great britain':'GB', my:'US', mi:'US', usa:'US',
  'united states of america':'US', uae:'AE', uc:'AU', 'han quoc':'KR', 'dai loan':'TW',
  'hong kong':'HK', 'ma cao':'MO', 'trung quoc':'CN', 'nhat ban':'JP', nga:'RU',
}))

function contains({lat,lng}: Location, spot: Spot) {
  const rad = Math.PI/180
  const h = Math.sin((lat-spot.lat)*rad/2)**2 +
    Math.cos(lat*rad)*Math.cos(spot.lat*rad)*Math.sin((lng-spot.lng)*rad/2)**2
  return h <= Math.sin(spot.km/(2*6371.0088))**2
}

export function createMatcher(definitions: StickerDef[]) {
  const spots = definitions.flatMap(({id,spots}) => spots.map(spot => ({id,spot})))
    .sort((a,b) => a.spot.km-b.spot.km)
  const countries = new Map<string,string>()
  const names = new Map(aliases)
  const locales = ['vi','en'].map(lang=>new Intl.DisplayNames(lang,{type:'region'}))
  for (const {id,country} of definitions) {
    if (!country || country==='VN') continue
    countries.set(country,id)
    for (const locale of locales) names.set(fold(locale.of(country)!),country)
  }
  return (place: Location): {id:string;spot?:Spot} | undefined => {
    const hit = spots.find(({spot}) => contains(place,spot))
    if (hit) return hit
    const code = place.countryCode?.trim().toUpperCase()
    const region = code && /^[A-Z]{2}$/.test(code) ? code : names.get(fold(place.country??''))
    const id = region && countries.get(region==='UK'?'GB':region)
    return id ? {id} : undefined
  }
}
export const matchSticker = createMatcher(stickers)
export const stickerFor = (place: Location) => matchSticker(place)?.id

type Candidate = {index:number;id:string;kind:'manual'|'spot'|'country'}
export function candidates(legs: Leg[], match=matchSticker) {
  const home = legs[0]?.from
  const origin = home && match(home)?.spot
  const seen = new Set<string>()
  const result: Candidate[] = []
  legs.forEach(({to,sticker},index) => {
    if (sticker==='none') return
    const manual = sticker && stickerById.has(sticker)
    if (manual) {
      result.push({index,id:sticker,kind:'manual'})
      seen.add(sticker)
      return
    }
    if ((home && home.lat===to.lat && home.lng===to.lng) || (origin && contains(to,origin))) return
    const hit = match(to)
    if (!hit || seen.has(hit.id)) return
    seen.add(hit.id)
    result.push({index,id:hit.id,kind:hit.spot?'spot':'country'})
  })
  return result
}

// Times exclude all holds. Consecutive arrivals have at least one hold between
// them. Dropping a hold only increases the remaining travel time.
export function spread(options: Candidate[], times:number[], lengths:number[], dwell:number) {
  const priority = {manual:2,spot:1,country:0}
  const ranked = [...options].sort((a,b)=>priority[b.kind]-priority[a.kind] || lengths[b.index]!-lengths[a.index]!)
  const chosen: Candidate[]=[]
  for (const c of ranked) {
    if (c.kind==='manual' || chosen.every(other=>Math.abs(times[other.index]!-times[c.index]!)+dwell>=.7-1e-9)) {
      chosen.push(c)
    }
  }
  return chosen.sort((a,b)=>a.index-b.index)
}
