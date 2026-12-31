/** Shared contract. Workers must not change this file without asking the coordinator. */
export type TravelMode = 'plane' | 'car' | 'motorbike' | 'train' | 'boat'

export interface Place { name: string; country?: string; countryCode?: string; lng: number; lat: number }

export interface Leg {
  id: string
  from: Place
  to: Place
  /** ISO yyyy-mm-dd, startDate <= endDate */
  startDate: string
  endDate: string
  mode: TravelMode
  /** Absent for automatic matching, "none" to hide, or a catalogue id. */
  sticker?: string
}

export type MapTheme = 'light' | 'dark'

export interface StorySettings {
  title: string
  subtitle: string
  /** seconds; default 30 */
  duration: number
  theme: MapTheme
  routeColor: string
  showDates: boolean
  showKm: boolean
}

export interface TripProject { legs: Leg[]; settings: StorySettings }

/** Path the vehicle follows, first point = from, last = to. Longitudes are unwrapped (may exceed ±180). */
export interface LegRoute { coordinates: [number, number][]; distanceKm: number; approximate: boolean }

export const STORY_WIDTH = 1080
export const STORY_HEIGHT = 1920

export interface StoryRenderer {
  /** 1080x1920 canvas with the complete composited frame (map + overlays). */
  readonly canvas: HTMLCanvasElement
  readonly duration: number
  /** Resolves routes, builds the timeline and loads the map. Latest call wins. */
  setProject(project: TripProject): Promise<void>
  /** Best effort, synchronous: live preview. Tiles may still be loading. */
  drawAt(timeSec: number): void
  /** Exact: resolves once every tile/glyph this frame needs is loaded and it is drawn. Used for export. */
  renderAt(timeSec: number, signal?: AbortSignal): Promise<void>
  dispose(): void
}
