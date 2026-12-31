import type { Leg, TravelMode, TripProject } from '../types'
import { fold, search, validPlace } from './places'
export const modes: Record<TravelMode, string> = {
  plane: 'Máy bay',
  car: 'Ô tô',
  motorbike: 'Xe máy',
  train: 'Tàu hỏa',
  boat: 'Tàu thủy',
}
export const modeKeys = Object.keys(modes) as TravelMode[]
export function validDate(s: string) {
  return (
    typeof s === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(s) &&
    !s.startsWith('0000') &&
    Number.isFinite(Date.parse(s)) &&
    new Date(s).toISOString().slice(0, 10) === s
  )
}
type Row = { line: number; error: string; leg?: Omit<Leg, 'id'> }
export function parseLines(input: string): Row[] {
  const result: Row[] = []
  input.split('\n').forEach((raw, i) => {
    if (!raw.trim()) return
    const fail = (error: string) => result.push({ line: i + 1, error })
    const match = raw.match(
      /^\s*([^>|]+)>([^>|]+)\|\s*(\d{2}\/\d{2}\/\d{4})\s*[-–]\s*(\d{2}\/\d{2}\/\d{4})\s*\|([^|]+)$/,
    )
    if (!match) return fail('Sai định dạng. Kiểm tra dấu phân cách và ngày theo mẫu.')
    const [, a = '', b = '', start = '', end = '', transport = ''] = match
    const origins = search(a, true),
      destinations = search(b, true)
    if (origins.length !== 1 || destinations.length !== 1)
      return fail(
        'Chưa xác định được “' +
          (origins.length !== 1 ? a : b).trim() +
          '”. Kiểm tra tên hoặc thêm riêng bằng ô tìm kiếm.',
      )
    const mode =
      modeKeys.find((k) => fold(modes[k]) === fold(transport) || k === fold(transport)) ??
      ({ thuyen: 'boat', 'tau lua': 'train', 'o to': 'car' } as Record<string, TravelMode>)[fold(transport)]
    if (!mode || !modeKeys.includes(mode)) return fail('Phương tiện không hợp lệ.')
    const startDate = start.split('/').reverse().join('-'),
      endDate = end.split('/').reverse().join('-')
    if (!validDate(startDate) || !validDate(endDate)) return fail('Ngày không tồn tại.')
    if (startDate > endDate) return fail('Ngày kết thúc trước ngày bắt đầu.')
    result.push({
      line: i + 1,
      error: '',
      leg: { from: origins[0]!, to: destinations[0]!, startDate, endDate, mode },
    })
  })
  return result
}
export const initial: TripProject = {
  legs: [],
  settings: {
    title: 'Hành trình của tôi',
    subtitle: '',
    duration: 30,
    theme: 'light',
    routeColor: '#e55329',
    showDates: true,
    showKm: true,
  },
}
export const example = 'Hà Nội > Đà Nẵng | 01/03/2026 - 05/03/2026 | máy bay'
export const sample: TripProject = {
  settings: { ...initial.settings, title: 'Từ Hà Nội đến Bangkok', subtitle: 'Tháng 3 năm 2026' },
  legs: parseLines(
    example +
      '\nĐà Nẵng > Hội An | 05/03/2026 - 06/03/2026 | xe máy\nHội An > Đà Nẵng | 07/03/2026 - 07/03/2026 | ô tô\nĐà Nẵng > Bangkok | 08/03/2026 - 11/03/2026 | máy bay',
  ).map((r, i) => ({ ...r.leg!, id: 'sample-' + i })),
}
export const encode = (project: TripProject) => JSON.stringify({ version: 1, project })
export function decode(raw: string): TripProject {
  const data = JSON.parse(raw)
  const project: TripProject = data?.project,
    s = project?.settings
  const ids = new Set<string>()
  if (
    data?.version !== 1 ||
    !s ||
    typeof s.title !== 'string' ||
    typeof s.subtitle !== 'string' ||
    ![15, 30, 60].includes(s.duration) ||
    !['light', 'dark'].includes(s.theme) ||
    typeof s.routeColor !== 'string' ||
    !/^#[a-f\d]{6}$/i.test(s.routeColor) ||
    typeof s.showDates !== 'boolean' ||
    typeof s.showKm !== 'boolean' ||
    !Array.isArray(project.legs)
  )
    throw Error('Dữ liệu không hợp lệ')
  for (const l of project.legs) {
    if (
      !l ||
      typeof l.id !== 'string' ||
      !l.id.trim() ||
      ids.has(l.id) ||
      !validPlace(l.from) ||
      !validPlace(l.to) ||
      !validDate(l.startDate) ||
      !validDate(l.endDate) ||
      l.startDate > l.endDate ||
      !modeKeys.includes(l.mode)
    )
      throw Error('Chặng không hợp lệ')
    // Keep future string ids round-trippable. The lazy catalogue resolves unknowns as automatic.
    if (typeof l.sticker !== 'string') delete l.sticker
    ids.add(l.id)
  }
  return project
}
