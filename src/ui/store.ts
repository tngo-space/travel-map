import { create } from 'zustand'
import type { TripProject } from '../types'
import { decode, encode, initial } from '../data/project'
const key = 'travel-map.story'
type State = { project: TripProject; warning: string; save: (project: TripProject) => void }
export const useTrip = create<State>((set) => {
  let project = initial,
    warning = ''
  try {
    const data = localStorage.getItem(key)
    if (data !== null) project = decode(data)
  } catch {
    warning = 'Không đọc được bản lưu. Hãy nhập bản sao lưu nếu có.'
  }
  return {
    project,
    warning,
    save(next) {
      try {
        localStorage.setItem(key, encode(next))
        set({ project: next, warning: '' })
      } catch {
        set({
          project: next,
          warning: 'Không thể lưu trong trình duyệt. Hãy tải bản sao JSON trước khi đóng trang.',
        })
      }
    },
  }
})
