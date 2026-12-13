/** UploadKon guest rules: what the uploader needs to know about a file. */
export type FileKind = 'image' | 'pdf' | 'video' | 'other'

export interface FileInfo {
  name: string
  size: number
  kind: FileKind
  /** Thumbnail URL for images. */
  thumb?: string
  /** The real File, when there is one. */
  file?: File
  /** Drawn artwork for files without a picture (kept for the tile renderer). */
  art?: 'swatches' | 'palette'
}

const MB = 1024 * 1024

/** Guest extensions from the live UploadKon home page (see src/lib/uploadkon-client.ts). */
export const ACCEPT =
  '.gif,.png,.jpg,.jpeg,.bmp,.zip,.rar,.docx,.doc,.pdf,.psd,.ppt,.xls,.xlsx,.ppsx,.iso,.xml,.srt,.7z,.svg,.mp3,.z01,.z02,.gz,.m4a'
export const LIMIT_LABEL = 'Up to 100 MB · 25 guest file types'

export function kindOf(file: File): FileKind {
  if (file.type.startsWith('image/')) return 'image'
  if (file.type.startsWith('video/')) return 'video'
  if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) return 'pdf'
  return 'other'
}

export function fromFile(file: File): FileInfo {
  const kind = kindOf(file)
  return { name: file.name, size: file.size, kind, file, thumb: kind === 'image' ? URL.createObjectURL(file) : undefined }
}

export function formatSize(bytes: number) {
  if (bytes >= MB) return `${(bytes / MB).toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}

/** "1.6 of 4.2 MB" while a file is going up. */
export function formatSent(fraction: number, bytes: number) {
  if (bytes >= MB) return `${((bytes * fraction) / MB).toFixed(1)} of ${(bytes / MB).toFixed(1)} MB`
  return `${Math.round((bytes * fraction) / 1024)} of ${Math.max(1, Math.round(bytes / 1024))} KB`
}

export const extOf = (name: string) => (name.split('.').pop() ?? '').toUpperCase().slice(0, 4)
