"use client";

import { useEffect, useState } from "react";
import { Settings } from "lucide-react";
import {
  EFFECT_OPTIONS,
  applyEffect,
  loadPrefs,
  savePrefs,
  type EffectKind,
  type EffectPrefs,
} from "@/src/lib/effects/manager";

/** Gear toggle in the floating header: one effect at a time + density slider. Persisted in localStorage. */
export function EffectsToggle() {
  const [prefs, setPrefs] = useState<EffectPrefs>({ effect: "off", density: 60 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = loadPrefs();
    setPrefs(stored);
    applyEffect(stored);
    return () => {};
  }, []);

  function update(next: EffectPrefs) {
    setPrefs(next);
    savePrefs(next);
    applyEffect(next);
  }

  function pick(effect: EffectKind) {
    update({ ...prefs, effect });
  }

  return (
    <div className="fx-wrap">
      <button
        type="button"
        className="icon-btn fx-gear"
        aria-label="Background effects"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <Settings size={16} />
      </button>
      {open && (
        <>
          <button type="button" className="fx-backdrop" aria-label="Close effects menu" onClick={() => setOpen(false)} />
          <div className="fx-popover" role="dialog" aria-label="Background effects">
            <div className="fx-title">Background effects</div>
            <div className="fx-opts" role="radiogroup" aria-label="Effect">
              {EFFECT_OPTIONS.map((opt) => (
                <label key={opt.id} className="fx-opt">
                  <input
                    type="radio"
                    name="fx-effect"
                    checked={prefs.effect === opt.id}
                    onChange={() => pick(opt.id)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
            <label className="fx-density">
              <span className="fx-density-head">
                <span>Density</span>
                <span className="fx-density-val">{prefs.density}</span>
              </span>
              <input
                type="range"
                min={20}
                max={100}
                step={1}
                value={prefs.density}
                aria-label="Effect density"
                onChange={(e) => update({ ...prefs, density: Number(e.target.value) })}
              />
            </label>
          </div>
        </>
      )}
    </div>
  );
}
