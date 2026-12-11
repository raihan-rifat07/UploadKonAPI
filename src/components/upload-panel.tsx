"use client";

import { useMemo, useRef, useState } from "react";
import { sileo } from "sileo";
import { CheckCircle2, Copy, FileUp, LoaderCircle, ShieldCheck, Sparkles, UploadCloud, X } from "lucide-react";

const MAX = 100 * 1024 * 1024;
const ALLOWED_EXTS: string[] = ["gif", "png", "jpg", "jpeg", "bmp", "zip", "rar", "docx", "doc", "pdf", "psd", "ppt", "xls", "xlsx", "ppsx", "iso", "xml", "srt", "7z", "svg", "mp3", "z01", "z02", "gz", "m4a"];

function validateFile(filename: string): string | undefined {
  const dot = filename.lastIndexOf(".");
  const ext = dot > 0 ? filename.slice(dot + 1).toLowerCase() : "";
  if (!ext) return "UploadKon needs a file extension.";
  if (!ALLOWED_EXTS.includes(ext)) return `UploadKon does not accept .${ext} for guests.`;
  return undefined;
}

type Stage = "idle" | "uploading" | "done" | "error";

export function UploadPanel() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [stage, setStage] = useState<Stage>("idle");
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");
  const [deleteUrl, setDeleteUrl] = useState("");
  const [dragging, setDragging] = useState(false);

  const busy = stage === "uploading";
  const label = useMemo(() => ({ idle: "Ready to upload", uploading: "Uploading securely…", done: "Upload completed", error: "Upload stopped" }[stage]), [stage]);

  function choose(next: File | null) {
    if (!next) return;
    setUrl(""); setDeleteUrl(""); setMessage("");
    if (next.size > MAX) { setStage("error"); setMessage("This guest profile is capped at 100 MB."); sileo.error({ title: "File too large", description: "This guest profile is capped at 100 MB." }); return; }
    const blocked = validateFile(next.name);
    if (blocked) { setStage("error"); setMessage(blocked); sileo.error({ title: "File type not accepted", description: blocked }); return; }
    setFile(next); setStage("idle"); setProgress(0);
  }

  async function startUpload() {
    if (!file || busy) return;
    setStage("uploading"); setProgress(30); setMessage(""); setUrl(""); setDeleteUrl("");
    try {
      const data = await sileo.promise(
        (async () => {
          const form = new FormData();
          form.set("file", file, file.name);
          const res = await fetch("/api/upload", { method: "POST", body: form });
          const d = await res.json();
          if (!res.ok || !d.ok) throw new Error(d.error || "Upload failed");
          return d;
        })(),
        {
          loading: { title: "Uploading", description: file.name },
          success: (d) => ({ title: "Upload complete", description: d.note || "File is ready to share." }),
          error: (err) => ({ title: "Upload failed", description: err instanceof Error ? err.message : "Upload failed" }),
        },
      );
      setUrl(data.shareUrl || data.directUrl || "");
      if (data.deleteUrl) setDeleteUrl(data.deleteUrl);
      setProgress(100); setStage("done");
      setMessage(data.note || "File is ready to share.");
    } catch (e) {
      setStage("error"); setMessage(e instanceof Error ? e.message : "Upload failed");
    }
  }

  async function copy(text: string) {
    await navigator.clipboard.writeText(text);
    setMessage("Link copied.");
    sileo.success({ title: "Link copied", description: "Share link is on your clipboard." });
  }

  return (
    <div className="upload-card" id="upload">
      <div className="upload-topline"><div><div className="eyebrow">Guest uploader</div><h2>Drop a file. Get a share link.</h2></div><div className="upload-chip"><ShieldCheck size={14}/> Direct upload</div></div>
      <p className="upload-sub">Persian file & image host — uploadkon.ir. Guest cap 100 MB — Guest files deleted after 15 days.</p>
      <div className={`dropzone${dragging ? " dragging" : ""}${file ? " has-file" : ""}`} onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); choose(e.dataTransfer.files?.[0] || null); }}>
        <input ref={inputRef} hidden type="file" onChange={(e) => choose(e.target.files?.[0] || null)} />
        {file ? <><div className="selected-file"><div className="selected-icon"><FileUp size={18}/></div><div><strong>{file.name}</strong><span>{(file.size / 1024 / 1024).toFixed(2)} MB</span></div><button className="icon-btn light" onClick={() => { setFile(null); setStage("idle"); setProgress(0); setUrl(""); setDeleteUrl(""); }} aria-label="Remove file"><X size={16}/></button></div></> : <button className="drop-content" onClick={() => inputRef.current?.click()}><div className="drop-icon"><UploadCloud size={23}/></div><strong>Choose a file or drag it here</strong><span>Up to 100 MB · 25 guest file types</span></button>}
      </div>
      <div className="upload-fields"><button className="button primary" onClick={() => void startUpload()} disabled={!file || busy}><Sparkles size={16}/>{busy ? <><LoaderCircle size={16} className="spin"/> {label}</> : "Upload file"}</button></div>
      <div className="progress-wrap"><div className="progress-track"><div className="progress-bar" style={{ width: `${progress}%` }}/></div><div className="progress-meta"><span>{label}</span><span>{progress}%</span></div></div>
      {message && <div className={`upload-message ${stage === "error" ? "error" : stage === "done" ? "success" : ""}`}>{stage === "done" ? <CheckCircle2 size={16}/> : stage === "error" ? <X size={16}/> : <ShieldCheck size={16}/>}<span>{message}</span></div>}
      {url && <div className="share-result"><div><span>Share URL</span><a href={url} target="_blank" rel="noreferrer">{url}</a></div><button className="button ghost" onClick={() => void copy(url)}><Copy size={15}/> Copy</button></div>}
      {deleteUrl && <div className="share-result"><div><span>Delete URL (keep it safe)</span><a href={deleteUrl} target="_blank" rel="noreferrer">{deleteUrl}</a></div><button className="button ghost" onClick={() => void copy(deleteUrl)}><Copy size={15}/> Copy</button></div>}
    </div>
  );
}
