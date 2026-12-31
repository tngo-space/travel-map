import type { StoryRenderer } from '../types'
import { STORY_HEIGHT, STORY_WIDTH } from '../types'
import {
  BufferTarget,
  CanvasSource,
  Mp4OutputFormat,
  Output,
  Quality,
  WebMOutputFormat,
  canEncodeVideo,
} from 'mediabunny'

export interface ExportOptions {
  fps?: number
  bitrate?: number
  signal?: AbortSignal
  onProgress?: (fraction: number) => void
}
export interface ExportResult {
  blob: Blob
  extension: 'mp4' | 'webm'
  mimeType: string
}

const defaultBitrate = 11_000_000

async function selectFormat(frameRate: number, quality: Quality) {
  if (typeof VideoEncoder === 'undefined' || typeof VideoFrame === 'undefined') return null
  const config = { width: STORY_WIDTH, height: STORY_HEIGHT, frameRate, quality }
  if (await canEncodeVideo('avc', config).catch(() => false)) return 'mp4'
  if (await canEncodeVideo('vp9', config).catch(() => false)) return 'webm'
  return null
}

const unsupported = 'Trình duyệt chưa hỗ trợ xuất video H.264 hoặc VP9 bằng WebCodecs.'

export async function exportSupport(): Promise<{
  supported: boolean
  format: 'mp4' | 'webm' | null
  reason?: string
}> {
  const format = await selectFormat(30, new Quality({ bitrate: defaultBitrate }))
  return format ? { supported: true, format } : { supported: false, format, reason: unsupported }
}

export async function exportVideo(
  renderer: StoryRenderer,
  options: ExportOptions = {},
): Promise<ExportResult> {
  const { fps = 30, bitrate = defaultBitrate, signal, onProgress } = options
  signal?.throwIfAborted()
  const count = Math.round(renderer.duration * fps)
  if (!Number.isSafeInteger(count) || count < 1 || fps <= 0)
    throw new RangeError('Thời lượng hoặc tốc độ khung hình không hợp lệ.')
  const quality = new Quality({ bitrate })
  const extension = await selectFormat(fps, quality)
  signal?.throwIfAborted()
  if (!extension) throw new Error(unsupported)
  const mp4 = extension === 'mp4'
  const target = new BufferTarget()
  const output = new Output({
    target,
    format: mp4 ? new Mp4OutputFormat({ fastStart: 'in-memory' }) : new WebMOutputFormat(),
  })
  const source = new CanvasSource(renderer.canvas, {
    codec: mp4 ? 'avc' : 'vp9',
    quality,
    keyFrameInterval: 2,
  })
  output.addVideoTrack(source, { frameRate: fps })

  // Message tasks keep yielding even when animation frames are suspended.
  const channel = new MessageChannel()
  const yieldTask = () =>
    new Promise<void>((resolve) => {
      channel.port1.onmessage = () => resolve()
      channel.port2.postMessage(null)
    })
  const cancel = () => {
    void output.cancel()
  }
  signal?.addEventListener('abort', cancel, { once: true })
  try {
    await output.start()
    onProgress?.(0)
    let lastYield = performance.now()
    for (let i = 0; i < count; i++) {
      signal?.throwIfAborted()
      const time = i / fps
      await renderer.renderAt(time, signal)
      signal?.throwIfAborted()
      await source.add(time, 1 / fps)
      signal?.throwIfAborted()
      if (i + 1 < count) onProgress?.((i + 1) / count)
      if (performance.now() - lastYield >= 24) {
        await yieldTask()
        lastYield = performance.now()
      }
    }
    signal?.throwIfAborted()
    await output.finalize()
    signal?.throwIfAborted()
    const mimeType = 'video/' + extension
    const blob = new Blob([target.buffer!], { type: mimeType })
    onProgress?.(1)
    return { blob, extension, mimeType }
  } catch (error) {
    if (output.state !== 'finalized') await output.cancel()
    signal?.throwIfAborted()
    throw error
  } finally {
    signal?.removeEventListener('abort', cancel)
    channel.port1.close()
    channel.port2.close()
  }
}
