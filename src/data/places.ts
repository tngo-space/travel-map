import type { Place } from '../types'

type Entry = [string, number, number, string?, string?]
const entries: Entry[] = [
  ['Hà Nội', 105.834, 21.028, undefined, 'hanoi'],
  [
    'TP. Hồ Chí Minh',
    106.7,
    10.776,
    undefined,
    'hcm|tphcm|ho chi minh|ho chi minh city|sai gon|saigon|tp ho chi minh',
  ],
  ['Đà Nẵng', 108.203, 16.054, undefined, 'danang'],
  ['Đà Lạt', 108.438, 11.941, undefined, 'dalat'],
  ['Huế', 107.59, 16.463],
  ['Hội An', 108.338, 15.88],
  ['Nha Trang', 109.196, 12.239],
  ['Phú Quốc', 103.96, 10.22],
  ['Sa Pa', 103.844, 22.336, undefined, 'sapa'],
  ['Hải Phòng', 106.688, 20.844],
  ['Cần Thơ', 105.79, 10.045],
  ['Hạ Long', 107.08, 20.95],
  ['Vũng Tàu', 107.084, 10.346],
  ['Hà Giang', 104.98, 22.82],
  ['Ninh Bình', 105.974, 20.25],
  ['Quy Nhơn', 109.22, 13.78],
  ['Phan Thiết', 108.1, 10.93],
  ['Mũi Né', 108.29, 10.93],
  ['Buôn Ma Thuột', 108.04, 12.67],
  ['Côn Đảo', 106.61, 8.68],
  ['An Giang', 105.12, 10.52],
  ['Bắc Ninh', 106.076, 21.18],
  ['Cà Mau', 105.15, 9.18],
  ['Cao Bằng', 106.26, 22.67],
  ['Đắk Lắk', 108.24, 12.77],
  ['Điện Biên', 103.02, 21.39],
  ['Đồng Nai', 107.16, 11.06],
  ['Đồng Tháp', 105.63, 10.46],
  ['Gia Lai', 108.15, 13.98],
  ['Hà Tĩnh', 105.9, 18.34],
  ['Hưng Yên', 106.05, 20.65],
  ['Khánh Hòa', 109.05, 12.29],
  ['Lai Châu', 103.45, 22.39],
  ['Lâm Đồng', 108.07, 11.58],
  ['Lạng Sơn', 106.76, 21.85],
  ['Lào Cai', 103.97, 22.48],
  ['Nghệ An', 104.98, 19.23],
  ['Phú Thọ', 105.22, 21.32],
  ['Quảng Ngãi', 108.8, 15.12],
  ['Quảng Ninh', 107.2, 21.01],
  ['Quảng Trị', 107.19, 16.75],
  ['Sơn La', 103.91, 21.33],
  ['Tây Ninh', 106.1, 11.31],
  ['Thái Nguyên', 105.85, 21.59],
  ['Thanh Hóa', 105.78, 19.81],
  ['Tuyên Quang', 105.22, 21.82],
  ['Vĩnh Long', 105.97, 10.25],
  ['Đồng Hới', 106.62, 17.47],
  ['Vinh', 105.68, 18.68],
  ['Pleiku', 108.01, 13.98],
  ['Tuy Hòa', 109.31, 13.09],
  ['Bến Tre', 106.38, 10.24],
  ['Mộc Châu', 104.64, 20.83],
  ['Bangkok', 100.502, 13.756, 'Thái Lan'],
  ['Chiang Mai', 98.985, 18.79, 'Thái Lan'],
  ['Phuket', 98.39, 7.88, 'Thái Lan'],
  ['Singapore', 103.85, 1.29, 'Singapore'],
  ['Kuala Lumpur', 101.69, 3.14, 'Malaysia'],
  ['Bali', 115.19, -8.41, 'Indonesia'],
  ['Jakarta', 106.85, -6.2, 'Indonesia'],
  ['Phnom Penh', 104.93, 11.56, 'Campuchia'],
  ['Siem Reap', 103.86, 13.36, 'Campuchia'],
  ['Tokyo', 139.69, 35.68, 'Nhật Bản'],
  ['Kyoto', 135.77, 35.01, 'Nhật Bản'],
  ['Osaka', 135.5, 34.69, 'Nhật Bản'],
  ['Seoul', 126.98, 37.57, 'Hàn Quốc'],
  ['Busan', 129.08, 35.18, 'Hàn Quốc'],
  ['Đài Bắc', 121.56, 25.03, 'Đài Loan', 'taipei'],
  ['Hồng Kông', 114.17, 22.32, 'Trung Quốc', 'hong kong'],
  ['Bắc Kinh', 116.4, 39.9, 'Trung Quốc', 'beijing'],
  ['Thượng Hải', 121.47, 31.23, 'Trung Quốc', 'shanghai'],
  ['Sydney', 151.21, -33.87, 'Úc'],
  ['Melbourne', 144.96, -37.81, 'Úc'],
  ['Paris', 2.35, 48.86, 'Pháp'],
  ['London', -0.128, 51.51, 'Anh', 'luan don'],
  ['Berlin', 13.4, 52.52, 'Đức'],
  ['Rome', 12.49, 41.9, 'Ý', 'roma'],
  ['Barcelona', 2.17, 41.38, 'Tây Ban Nha'],
  ['Amsterdam', 4.9, 52.37, 'Hà Lan'],
  ['New York', -74.006, 40.71, 'Hoa Kỳ', 'nyc'],
  ['Los Angeles', -118.24, 34.05, 'Hoa Kỳ'],
  ['San Francisco', -122.42, 37.77, 'Hoa Kỳ'],
  ['Dubai', 55.27, 25.2, 'UAE'],
]
export const fold = (s: string) =>
  s.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd').replace(/\s+/g, ' ')
const index = entries.map(([name, lng, lat, country = 'Việt Nam', aliases = '']) => ({
  place: { name, lng, lat, country },
  keys: [fold(name), ...aliases.split('|').filter(Boolean)],
}))
export function search(term: string, exact = false): Place[] {
  const q = fold(term)
  if (!q) return []
  return index
    .map(({ place, keys }) => ({
      place,
      rank: keys.includes(q)
        ? 0
        : keys.some((k) => k.startsWith(q))
          ? 1
          : keys.some((k) => k.includes(q))
            ? 2
            : 3,
    }))
    .filter((r) => r.rank <= (exact ? 0 : 2))
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 7)
    .map((r) => r.place)
}
export function validPlace(p: unknown): p is Place {
  if (!p || typeof p !== 'object') return false
  const { name, lng, lat, country, countryCode } = p as Place
  return (
    typeof name === 'string' &&
    !!name.trim() &&
    Number.isFinite(lng) &&
    Math.abs(lng) <= 180 &&
    Number.isFinite(lat) &&
    Math.abs(lat) <= 90 &&
    [country, countryCode].every((v) => v === undefined || typeof v === 'string')
  )
}
export function photonPlaces(data: unknown): Place[] {
  const features = (data as { features?: unknown })?.features
  if (!Array.isArray(features)) return []
  return features.flatMap((f) => {
    const coords = f?.geometry?.coordinates
    const p = {
      name: f?.properties?.name,
      country: f?.properties?.country,
      lng: coords?.[0],
      lat: coords?.[1],
    }
    return validPlace(p) ? [p] : []
  })
}
