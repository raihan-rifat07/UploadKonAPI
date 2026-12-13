/**
 * Real UploadKon uploader: POSTs the file to this app's own /api/upload route
 * (which forwards it to uploadkon.ir) with XMLHttpRequest so the browser
 * reports real upload progress. No mock timing, no fake URL.
 */
export const MAX_BYTES = 100 * 1024 * 1024

export interface UploadTarget {
  name: string
  size: number
  /** The real File to send. */
  file?: File
}

export interface UploadResult {
  shareUrl: string
  directUrl?: string
  deleteUrl?: string
  note?: string
}

export class UploadError extends Error {
  constructor(
    message: string,
    public code: 'connection_lost' | 'aborted',
  ) {
    super(message)
  }
}

/** POST one file to /api/upload, reporting real XHR upload progress (0–1). */
export function uploadFile(
  file: UploadTarget,
  onProgress: (fraction: number) => void,
  signal?: AbortSignal,
): Promise<UploadResult> {
  const realFile = file.file
  if (!realFile) return Promise.reject(new UploadError('No file to upload', 'aborted'))
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    const form = new FormData()
    form.set('file', realFile, file.name)
    let settled = false
    const fail = (err: UploadError) => {
      if (settled) return
      settled = true
      reject(err)
    }
    signal?.addEventListener(
      'abort',
      () => {
        xhr.abort()
        fail(new UploadError('Upload cancelled', 'aborted'))
      },
      { once: true },
    )
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && e.total > 0) onProgress(Math.min(1, e.loaded / e.total))
    }
    xhr.onload = () => {
      if (settled) return
      settled = true
      let data: { ok?: boolean; error?: string; shareUrl?: string; directUrl?: string; deleteUrl?: string; note?: string }
      try {
        data = JSON.parse(xhr.responseText)
      } catch {
        reject(new UploadError(`UploadKon returned HTTP ${xhr.status} (non-JSON)`, 'connection_lost'))
        return
      }
      if (xhr.status < 200 || xhr.status >= 300 || !data.ok) {
        reject(new UploadError(data.error || `Upload failed (HTTP ${xhr.status})`, 'connection_lost'))
        return
      }
      if (!data.shareUrl) {
        reject(new UploadError('UploadKon accepted the file but returned no share link', 'connection_lost'))
        return
      }
      onProgress(1)
      resolve({ shareUrl: data.shareUrl, directUrl: data.directUrl, deleteUrl: data.deleteUrl, note: data.note })
    }
    xhr.onerror = () => fail(new UploadError('Connection lost', 'connection_lost'))
    xhr.ontimeout = () => fail(new UploadError('Connection timed out', 'connection_lost'))
    xhr.open('POST', '/api/upload')
    xhr.send(form)
  })
}

/** The server finishes the upload in the same request — nothing left to finalise. */
export function finalizeUploads(): Promise<void> {
  return Promise.resolve()
}

/** Nothing stateful to reset between batches. */
export function resetUploadService() {}
