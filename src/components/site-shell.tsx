"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, UploadCloud } from "lucide-react";
import { useState } from "react";
import { EffectsToggle } from "./effects-toggle";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <div className="app-shell">
      <header className="nav-wrap">
        <div className="nav-glass">
          <Link href="/" className="brand" aria-label="UploadKon home" onClick={() => setOpen(false)}>
            <img src="/logo-mark.svg" alt="" width="30" height="30" />
            <span>Upload<span className="brand-accent">Kon</span></span>
          </Link>
          <nav className="nav-links" aria-label="Primary navigation">
            <Link href="/#upload" className={pathname === "/" ? "nav-link active" : "nav-link"}>Upload</Link>
            <a href="https://uploadkon.ir" target="_blank" rel="noreferrer" className="nav-link">uploadkon.ir ↗</a>
          </nav>
          <div className="nav-actions">
            <span className="cap-note">100 MB guest</span>
            <EffectsToggle />
            <Link className="upload-nav" href="/#upload"><UploadCloud size={16}/> Upload</Link>
            <button className="mobile-toggle" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X size={19}/> : <Menu size={19}/>}</button>
          </div>
        </div>
        {open && (
          <div className={`mobile-menu${open ? " open" : ""}`}>
            <Link href="/#upload" onClick={() => setOpen(false)}><UploadCloud size={15}/> Start an upload</Link>
            <a href="https://uploadkon.ir" target="_blank" rel="noreferrer">uploadkon.ir ↗</a>
          </div>
        )}
      </header>
      <main>{children}</main>
      <footer className="footer container">
        <div className="footer-brand"><img src="/logo-mark.svg" alt="" width="24" height="24"/><span>UploadKon</span></div>
        <div className="footer-copy">Independent TypeScript client · guest upload · share links</div>
        <div className="footer-links"><a href="https://uploadkon.ir" target="_blank" rel="noreferrer">uploadkon.ir</a></div>
      </footer>
    </div>
  );
}
