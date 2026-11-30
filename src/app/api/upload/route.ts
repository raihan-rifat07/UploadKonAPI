import { NextRequest, NextResponse } from "next/server";
import { uploadkonUpload, uploadkonValidate, UPLOADKON_MAX_BYTES } from "@/src/lib/uploadkon-client";
export const runtime = "nodejs";

// Guest upload for UploadKon — one multipart POST:
//   POST /api/upload  (form: file, expireSeconds? for tmpfiles)
//   -> { ok, shareUrl, directUrl?, deleteUrl?, pageUrl?, note? }
export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof Blob) || file.size === 0) {
      return NextResponse.json({ ok: false, error: "file is required" }, { status: 400 });
    }
    const filename = (file as File).name || "upload";
    if (file.size > UPLOADKON_MAX_BYTES) return NextResponse.json({ ok: false, error: "UploadKon guest limit is 100 MB per file." }, { status: 413 });
    const blocked = uploadkonValidate(filename);
    if (blocked) return NextResponse.json({ ok: false, error: blocked }, { status: 400 });
    const result = await uploadkonUpload({ file, filename });
    return NextResponse.json({
      ok: true,
      shareUrl: result.links.downloadUrl,
      directUrl: result.links.directUrl,
      deleteUrl: result.links.deleteUrl,
      note: result.links.downloadUrl
        ? "Uploaded to UploadKon — guest files are deleted after 15 days."
        : "UploadKon accepted the file but returned no link — see raw message.",
      raw: result.raw
    });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Upload failed" }, { status: 502 });
  }
}
