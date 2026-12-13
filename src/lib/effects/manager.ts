import { SakuraRain } from './sakura/core'
import { snowGlobe } from './snow/index'

export type EffectKind = 'off' | 'sakura' | 'snow'

export interface EffectPrefs {
  effect: EffectKind
  /** Particle count, 20–100. */
  density: number
}

export const EFFECTS_KEY = 'fx-prefs'

export const DEFAULT_PREFS: EffectPrefs = { effect: 'off', density: 60 }

export const EFFECT_OPTIONS: { id: EffectKind; label: string }[] = [
  { id: 'off', label: 'Off' },
  { id: 'sakura', label: 'Sakura rain' },
  { id: 'snow', label: 'Snowdust' },
]

function isKind(v: unknown): v is EffectKind {
  return v === 'off' || v === 'sakura' || v === 'snow'
}

export function loadPrefs(): EffectPrefs {
  if (typeof window === 'undefined') return { ...DEFAULT_PREFS }
  try {
    const raw = JSON.parse(localStorage.getItem(EFFECTS_KEY) || 'null')
    if (!raw || typeof raw !== 'object') return { ...DEFAULT_PREFS }
    return {
      effect: isKind(raw.effect) ? raw.effect : 'off',
      density: Math.min(100, Math.max(20, Math.round(Number(raw.density) || DEFAULT_PREFS.density))),
    }
  } catch {
    return { ...DEFAULT_PREFS }
  }
}

export function savePrefs(prefs: EffectPrefs): void {
  try {
    localStorage.setItem(EFFECTS_KEY, JSON.stringify(prefs))
  } catch {
    // private mode — effect still applies for this visit
  }
}

type Running = { destroy(): void }

let current: Running | null = null

/** One effect at a time. Default off. Never starts when the OS asks for reduced motion. */
export function applyEffect(prefs: EffectPrefs): void {
  if (typeof window === 'undefined') return
  current?.destroy()
  current = null
  if (prefs.effect === 'off') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const count = Math.min(100, Math.max(20, Math.round(prefs.density)))
  current =
    prefs.effect === 'sakura'
      ? new SakuraRain({ count })
      : snowGlobe({ count })
}

export function destroyEffect(): void {
  current?.destroy()
  current = null
}
