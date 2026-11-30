# UploadKon — guest file uploader

A clean, minimal guest uploader for **https://uploadkon.ir**, with the SfileX
design (same layout, fonts and upload card as the SfileUploaderAPI suite —
hero, floating glass nav, upload card, feature grid).

- Guest upload, no account, no API key.
- Guest cap: **100 MB** per file. Guest files deleted after 15 days.
- 25 guest file types.
- One API route: `POST /api/upload` (multipart `file`, `expireSeconds?` for
  tmpfiles) → `{ ok, shareUrl, directUrl?, deleteUrl?, note? }`.
- `GET /api/health` for deploy smoke checks.

## Provider protocol

UploadKon is a Persian (Farsi, RTL) Kleeja file/image host. Protocol mapped from the live site's own client code (2026-11-30):

- `POST https://uploadkon.ir/` (the homepage itself), multipart: `file=<blob>`, `submitr=1`, `ajax=1`, header `X-Requested-With: XMLHttpRequest`. Max 25 files, 100 MB each.
- Files over 10 MB use the chunked path (`uploadChunks` in the site's `filedrop.js`): 10 MB slices, same POST, extra fields `chunk`, `chunks`, `filename`, `filesize`.
- Response: JSON array `[{ message_type, message_content }]` — the success message HTML carries the download link (and usually a delete link), rendered by the site's `show_messages()`.
- Guest extensions (25): gif, png, jpg, jpeg, bmp, zip, rar, docx, doc, pdf, psd, ppt, xls, xlsx, ppsx, iso, xml, srt, 7z, svg, mp3, z01, z02, gz, m4a. No .txt.

**Live status (honest):** the upload POST currently produces NO result from datacenter egress — one attempt returned the site's own security-system JSON ("the site's security system has been activated..."), other attempts HTTP 500 empty; a real cloud-browser check (3 attempts) reached 100/100 progress and then showed nothing — no link, no error. The adapter follows the verified client protocol exactly; retry from Render or any normal network. The API surfaces the failure honestly (502) instead of faking a link.

## Verification

UNVERIFIED — protocol mapped from live client code, but no live upload has succeeded yet (see above).

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Deploy (Render)

Blueprint included (`render.yaml`, Docker). No env vars are required — the
provider URL has a sane default; see `.env.example` to override it.

## Stack

Next.js 15 / React 19 / TypeScript, no database, no storage — files go
straight to the provider.
