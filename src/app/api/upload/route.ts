import { NextRequest, NextResponse } from "next/server";
import { uploadkonUpload, uploadkonValidate, UPLOADKON_MAX_BYTES } from "@/src/lib/uploadkon-client";
export const runtime = "nodejs";

// Guest upload for UploadKon — one multipart POST:
//   POST /api/upload  (form: file, expireSeconds? for tmpfiles)
//   -> { ok, shareUrl, directUrl?, deleteUrl?, pageUrl?, note? }
function methodNotAllowed() {
  return NextResponse.json({ ok: false, error: "method not allowed" }, { status: 405 });
}
export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;

export async function POST(req: NextRequest) {
  // Reject oversize bodies from the header before formData() buffers them.
  const contentLength = Number(req.headers.get("content-length") || 0);
  if (contentLength > UPLOADKON_MAX_BYTES + 1024 * 1024) {
    return NextResponse.json({ ok: false, error: "UploadKon guest limit is 100 MB per file." }, { status: 413 });
  }
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "expected multipart/form-data with a file field" }, { status: 400 });
  }
  try {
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
    const raw = error instanceof Error ? error.message : "";
    const message = /fetch failed|aborted|timeout|network/i.test(raw)
      ? "uploadkon.ir is unreachable right now — try again in a moment."
      : raw || "Upload failed";
    return NextResponse.json({ ok: false, error: message }, { status: 502 });
  }
}
