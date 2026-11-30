"use client";

import { SiteShell } from "@/src/components/site-shell";
import { UploadPanel } from "@/src/components/upload-panel";

export default function Home() {
  return <SiteShell>
    <section className="hero">
      <div className="container">
        <div className="eyebrow">uploadkon.ir — Persian file host</div>
        <h1>Send a file. <em>Share it</em> anywhere.</h1>
        <p className="hero-copy">A warm, simple guest uploader for uploadkon.ir. No account, no key — pick a file, get a share link, done.</p>
        <div className="hero-badges">
          <span className="mini-badge"><span className="mini-dot"/> Guest upload — no key</span>
          <span className="mini-badge">Up to 100 MB</span>
          <span className="mini-badge">Deleted after 15 days</span>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container"><UploadPanel/></div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">How it works</div>
          <h2>Three steps, nothing else.</h2>
          <p>No signup screens, no waiting rooms.</p>
        </div>
        <div className="steps">
          <div className="step"><b>01</b><h3>Pick a file</h3><p>Drag it in or choose from your device — up to 100 MB, 25 guest file types.</p></div>
          <div className="step"><b>02</b><h3>We upload it</h3><p>Straight to uploadkon.ir, in 10 MB chunks when the file is big.</p></div>
          <div className="step"><b>03</b><h3>Copy the link</h3><p>Share it anywhere. Keep the delete link safe — guest files vanish after 15 days.</p></div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">API</div>
          <h2>Use it from your own apps.</h2>
          <p>One multipart POST. No auth.</p>
        </div>
        <pre className="code">{`const form = new FormData();
form.set("file", file, file.name);
const res = await fetch("/api/upload", { method: "POST", body: form });
const data = await res.json(); // { ok, shareUrl, directUrl?, deleteUrl?, note? }`}</pre>
      </div>
    </section>
  </SiteShell>;
}
