"use client";

import { useRef } from "react";
import { sileo } from "sileo";
import { ShieldCheck } from "lucide-react";
import { FileUpload } from "@/src/components/file-upload/FileUpload";
import type { QueuePhase, UploadItem } from "@/src/components/file-upload/useUploadQueue";

/**
 * Upload page panel: the existing UploadKon card shell (header + copy) with the
 * FileUploadWeb cloud dropzone inside. Uploads go through the real /api/upload
 * call (XHR progress) — one file at a time, in queue order, with retry.
 */
export function UploadPanel() {
  const lastPhase = useRef<QueuePhase>("empty");

  function handleChange(items: UploadItem[], phase: QueuePhase) {
    const prev = lastPhase.current;
    lastPhase.current = phase;
    if (phase === prev) return;
    if (phase === "done") {
      const done = items.filter((i) => i.status === "done");
      sileo.success({
        title: done.length === 1 ? "Upload complete" : `${done.length} uploads complete`,
        description: done[0]?.result?.note || "File is ready to share.",
      });
    } else if (phase === "attention") {
      const failed = items.filter((i) => i.status === "failed");
      const rejected = items.filter((i) => i.status === "rejected");
      if (failed.length) {
        sileo.error({ title: "Upload failed", description: failed[0].error || "Check your connection and retry." });
      } else if (rejected.length) {
        sileo.error({ title: "File not accepted", description: rejected[0].error || "UploadKon does not accept this file." });
      }
    }
  }

  return (
    <div className="upload-card" id="upload">
      <div className="upload-topline"><div><div className="eyebrow">Guest uploader</div><h2>Drop a file. Get a share link.</h2></div><div className="upload-chip"><ShieldCheck size={14}/> Direct upload</div></div>
      <p className="upload-sub">Persian file &amp; image host — uploadkon.ir. Guest cap 100 MB — Guest files deleted after 15 days.</p>
      <FileUpload accent="#0D7377" onChange={handleChange} />
    </div>
  );
}
