'use client'

import './file-upload.css'
import { useLayoutEffect, useRef, useState, type CSSProperties, type Ref } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2, Copy, ShieldCheck } from 'lucide-react'
import { ACCEPT } from './files'
import { ROWS_H, WELL_H, WELL_W } from './layout'
import { EmptyInfo, QueueRow, RollText, StatusPill } from './parts'
import { useUploadFlow, type FileUploadHandle } from './useUploadFlow'
import type { QueuePhase, UploadItem } from './useUploadQueue'
import { FanLayer, Well } from './Well'

export type { FileUploadHandle } from './useUploadFlow'

export interface FileUploadProps {
  ref?: Ref<FileUploadHandle>
  theme?: 'light' | 'dark'
  accent?: string
  particles?: boolean
  /** Called whenever the real queue changes (never waits for an animation). */
  onChange?: (items: UploadItem[], phase: QueuePhase) => void
}

/**
 * UploadKon dropzone: the FileUploadWeb cloud well + file queue + status pill,
 * wired to the real /api/upload call (XHR with real progress) instead of the
 * source's mock uploader. Accent is UploadKon's own teal (#0D7377).
 */
export function FileUpload({ ref, theme = 'light', accent = '#0D7377', particles = true, onChange }: FileUploadProps) {
  // The well's inner 332×256 scene scales down on narrow screens so it never overflows.
  const wellWrapRef = useRef<HTMLDivElement>(null)
  const [wellW, setWellW] = useState(WELL_W)
  useLayoutEffect(() => {
    const el = wellWrapRef.current
    if (!el) return
    const measure = () => setWellW(Math.max(200, Math.min(WELL_W, el.clientWidth)))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const scale = wellW / WELL_W

  const flow = useUploadFlow({ ref, particles, scale, onChange })
  const { items } = flow
  const [copied, setCopied] = useState<string | null>(null)

  const copy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(url)
      window.setTimeout(() => setCopied((c) => (c === url ? null : c)), 2000)
    } catch {
      // clipboard unavailable (non-secure context) — the link stays visible to copy by hand
    }
  }

  const done = items.filter((i) => i.status === 'done' && i.result)

  return (
    <div
      ref={flow.rootRef}
      className="sl-up"
      data-theme={theme}
      style={{ '--accent': accent } as CSSProperties}
      role="group"
      aria-label="Upload files to UploadKon"
    >
      {/* ---------- header ---------- */}
      <div className="flex h-[46px] items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <RollText text={flow.title} className="sl-up__display h-[26px] text-[21px] leading-[26px] font-[650]" />
          <RollText text={flow.subtitle} className="mt-[1px] h-[18px] text-[13px] leading-[18px]" style={{ color: 'var(--ink-2)' }} />
        </div>
        <div className="sl-up__glass mt-0.5 flex h-[28px] shrink-0 items-center gap-1 rounded-full px-2.5 text-[11.5px] font-semibold">
          <ShieldCheck size={13} strokeWidth={2.4} style={{ color: accent }} />
          Direct upload
        </div>
      </div>

      {/* ---------- the well ---------- */}
      <div ref={wellWrapRef} className="mt-3.5">
        <Well flow={flow} accent={accent} width={wellW} height={Math.round(WELL_H * scale)} />
      </div>

      {/* ---------- queue ---------- */}
      <div className="relative mt-3.5" style={{ height: ROWS_H }}>
        <QueueList flow={flow} accent={accent} items={items} onCopy={copy} />
      </div>

      {/* ---------- status pill ---------- */}
      <div className="mt-4">
        <StatusPill mode={flow.pillMode} label={flow.pillLabel} accent={accent} theme={theme} onClick={flow.onPill} />
      </div>

      {/* ---------- real share links for finished files ---------- */}
      {done.length > 0 && (
        <div className="mt-4 flex flex-col gap-2">
          {done.map((it) => (
            <div key={it.id} className="sl-up__share">
              <CheckCircle2 size={16} className="shrink-0" style={{ color: accent }} />
              <div className="min-w-0 flex-1">
                <span className="sl-up__share-label">Share URL · {it.info.name}</span>
                <a className="sl-up__share-link" href={it.result!.shareUrl} target="_blank" rel="noreferrer">
                  {it.result!.shareUrl}
                </a>
                {it.result!.deleteUrl && (
                  <a className="sl-up__share-delete" href={it.result!.deleteUrl} target="_blank" rel="noreferrer">
                    Delete URL — keep it safe
                  </a>
                )}
              </div>
              <button type="button" className="sl-up__icon-btn shrink-0" aria-label={`Copy share link for ${it.info.name}`} onClick={() => void copy(it.result!.shareUrl)}>
                {copied === it.result!.shareUrl ? <CheckCircle2 size={16} style={{ color: accent }} /> : <Copy size={15} strokeWidth={2.2} />}
              </button>
            </div>
          ))}
        </div>
      )}

      <input ref={flow.inputRef} type="file" multiple accept={ACCEPT} hidden onChange={flow.onInputChange} />
      <FanLayer flow={flow} accent={accent} />
      <div className="sl-up__sr" aria-live="polite">
        {flow.announce}
      </div>
    </div>
  )
}

/** The rows area: the empty explainer, then one row per file. */
export function QueueList({
  flow,
  accent,
  items,
  onCopy,
}: {
  flow: ReturnType<typeof useUploadFlow>
  accent: string
  items: UploadItem[]
  onCopy?: (url: string) => void
}) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      {items.length === 0 ? (
        <motion.div key="empty" className="absolute inset-0" exit={{ opacity: 0, transition: { duration: 0.18, delay: 0 } }}>
          <EmptyInfo accent={accent} />
        </motion.div>
      ) : (
        <motion.div key="rows" className="sl-up__rows absolute inset-0" initial={{ opacity: 1 }} animate={{ opacity: 1 }}>
          <AnimatePresence initial>
            {items.map((it, i) => (
              <QueueRow key={it.id} item={it} view={flow.rowView(it)} index={i} onRetry={() => flow.queue.retry(it.id)} onRemove={() => flow.removeItem(it.id)} onCopy={onCopy} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
