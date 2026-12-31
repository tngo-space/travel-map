import { expect, it } from 'vitest'
import { search, photonPlaces } from './places'
import { parseLines, decode, encode, sample } from './project'

it('folds Vietnamese marks, preserves names and ranks exact hits first', () => {
  expect(search(' da lat ')[0]?.name).toBe('Đà Lạt')
  expect(search('HCM')[0]?.name).toContain('Hồ Chí Minh')
  expect(search('   ')).toEqual([])
})
it('ignores invalid Photon features', () => {
  expect(
    photonPlaces({
      features: [{}, null, { geometry: { coordinates: [106, 11] }, properties: { name: 'A', country: 'B' } }],
    }),
  ).toEqual([{ name: 'A', country: 'B', lng: 106, lat: 11 }])
})
const line = 'Hà Nội > Đà Nẵng | 01/03/2026 - 05/03/2026 | máy bay'
it('reviews every nonblank line without guessing partial names', () => {
  const rows = parseLines(
    [
      line,
      '',
      line.replace('Hà Nội', 'Hà'),
      line.replace('máy bay', 'tàu vũ trụ'),
      line.replace('01/03', '29/02'),
      line.replace('01/03', '06/03'),
      line + '|',
    ].join('\n'),
  )
  expect(rows[0]?.leg).toMatchObject({ startDate: '2026-03-01', mode: 'plane', to: { name: 'Đà Nẵng' } })
  expect(rows.slice(1).map((r) => r.line)).toEqual([3, 4, 5, 6, 7])
  expect(rows.slice(1).every((r) => r.error && !r.leg)).toBe(true)
})
it('round trips a versioned project', () => expect(decode(encode(sample))).toEqual(sample))
it('rejects broken or incompatible backups', () => {
  const leg = sample.legs[0]!
  for (const data of [
    '{',
    'null',
    '{}',
    encode(sample).replace('"version":1', '"version":2'),
    encode({ ...sample, legs: [leg, leg] }),
    encode({ ...sample, settings: { ...sample.settings, duration: 40 } }),
    ...[{ mode: 'bus' as never }, { from: { ...leg.from, lat: 91 } }, { startDate: '2026-02-30' }].map(
      (fields) => encode({ ...sample, legs: [{ ...leg, ...fields }] }),
    ),
  ])
    expect(() => decode(data)).toThrow()
})

it.each([
  ['Hangzhou','Hàng Châu'], ['東京','Tokyo'], ['Macau','Ma Cao'], ['Yangshuo','Dương Sóc'],
  ['Ho Chi Minh City','TP. Hồ Chí Minh'], ['Sevilla','Seville'], ['München','Munich'],
  ['Easter Island','Đảo Phục Sinh'], ['Ciudad de México','Thành phố México'],
])('finds the offline sticker destination %s', (query,name) => {
  expect(search(query,true).map(p=>p.name)).toEqual([name])
})
