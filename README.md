<!-- ==================== HEADER ==================== -->

<p align="center">
  <img src="public/logo-mark.svg" alt="UploadKonAPI Logo" width="110">
</p>

<h1 align="center">UploadKonAPI</h1>

<p align="center">
  <strong>Send a file. Share it anywhere.</strong>
</p>

<p align="center">
  A warm, simple guest uploader for <a href="https://uploadkon.ir">uploadkon.ir</a> — no account, no API key. Pick a file, get a share link, done.
</p>

<p align="center">
  <a href="https://github.com/raihan-rifat07/UploadKonAPI">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/github/stars/raihan-rifat07/UploadKonAPI?style=for-the-badge&logo=github&label=Stars" alt="Stars">
  <img src="https://img.shields.io/github/forks/raihan-rifat07/UploadKonAPI?style=for-the-badge&logo=github&label=Forks" alt="Forks">
  <img src="https://img.shields.io/github/issues/raihan-rifat07/UploadKonAPI?style=for-the-badge&label=Issues" alt="Issues">
  <img src="https://img.shields.io/github/last-commit/raihan-rifat07/UploadKonAPI?style=for-the-badge&label=Last Commit" alt="Last Commit">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=111111" alt="React">
  <img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker ready">
  <img src="https://img.shields.io/badge/Render-Ready-46E3B7?style=for-the-badge&logo=render&logoColor=111111" alt="Render ready">
</p>

<p align="center">
  <a href="#overview">Overview</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#features">Features</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#api-reference">API Reference</a> ·
  <a href="#installation">Installation</a> ·
  <a href="#deployment">Deployment</a>
</p>

---

> **Live demo:** none linked — the Render service (`uploadkonapi.onrender.com`) returned 404 on `/` and `/api/health` when checked on 2026-12-05, so no Live Demo button is included until the service is confirmed live. Deploy it yourself with the [Deployment](#deployment) section below.

## Screenshots

![UploadKon — Send a file. Share it anywhere.](./docs/banner.png)

The banner above (`docs/banner.png`) is the project's hero image. The shots below are from the current build, captured 2026-12-13 against the local app (real uploads to uploadkon.ir — see [Verification status](#verification-status)).

### Upload

<p align="center"><img src="./docs/screenshots/upload-1440.png" alt="UploadKon upload page with cloud dropzone" width="100%" /></p>

<p align="center"><img src="./docs/screenshots/upload-progress-1440.png" alt="Upload in progress with the cloud well filling" width="100%" /></p>

<p align="center"><img src="./docs/screenshots/upload-results-1440.png" alt="Completed upload with share link" width="100%" /></p>

### Background effects

<p align="center"><img src="./docs/screenshots/effects-1440.png" alt="Background effects menu in the header" width="100%" /></p>

<p align="center"><img src="./docs/screenshots/effects-sakura-1440.png" alt="Sakura petals falling over the upload page" width="100%" /></p>

### Mobile

<p align="center"><img src="./docs/screenshots/upload-360.png" alt="UploadKon on mobile" width="49%" /> <img src="./docs/screenshots/effects-360.png" alt="Background effects menu on mobile" width="49%" /></p>

## Overview

**UploadKonAPI** is a standalone guest uploader for [uploadkon.ir](https://uploadkon.ir), a Persian (Farsi, RTL) Kleeja file/image host.

It is a thin web/API layer over the provider: files go straight to uploadkon.ir. There is no database and no storage of your own — no accounts, no API keys, no signup screens, no waiting rooms.

### Project Highlights

| Component | Technology |
|---|---|
| Backend | Next.js 15.5.2 App Router (TypeScript) |
| Frontend | React 19, warm cream + Fraunces serif + teal accent |
| Uploads | Guest upload, up to 100 MB, 10 MB chunked slices |
| Provider | uploadkon.ir (Kleeja host) |
| Notifications | Sileo toasts |
| Deployment | Docker + Render Blueprint (`render.yaml`) |

## Features

| Area | Capability |
|---|---|
| Upload | Guest upload — no account, no API key |
| Upload | Up to **100 MB** per file (provider guest cap) |
| Upload | Files over 10 MB use the provider's chunked path (10 MB slices) |
| Upload | Drag-and-drop or file picker, with real per-file progress |
| Upload | Cloud dropzone: the well fills with real XHR upload progress, then turns green with the share link, copy button and delete-link reminder |
| Upload | File queue with per-file status (queued → uploading → done / error) and retry |
| UI | **Background effects** — gear in the header opens Off / sakura petals / snowfall plus a density slider (20–100); saved on this device, off by default, skipped when the system asks for reduced motion |
| Upload | **25 guest file types** (images, documents, archives, audio) |
| Upload | Delete link returned with the upload, when the provider gives one |
| Upload | Guest files deleted after **15 days** (provider policy) |
| API | One route: `POST /api/upload` (multipart `file`) |
| API | `GET /api/health` for deploy smoke checks |
| API | Honest errors — a failed upstream upload surfaces as 502, never a fake link |
| UI | Warm cream + Fraunces serif + teal accent, centered hero, 3-step flow |
| UI | Sileo toasts, responsive mobile/desktop |
| Deployment | Docker + Render Blueprint (`render.yaml`), no env vars required |

## How it works

Three steps, nothing else. No signup screens, no waiting rooms.

| Step | What happens |
|---|---|
| 01 — Pick a file | Drag it in or choose from your device — up to 100 MB, 25 guest file types. |
| 02 — We upload it | Straight to uploadkon.ir, in 10 MB chunks when the file is big. |
| 03 — Copy the link | Share it anywhere. Keep the delete link safe — guest files vanish after 15 days. |

## Architecture

```mermaid
flowchart TD
    Browser["Browser\nUpload panel + cloud dropzone\n(src/components/file-upload/FileUpload.tsx)"] --> Web["Next.js App Router\nsrc/app/page.tsx"]
    Browser --> FX["Background effects\nHeader gear (src/components/effects-toggle.tsx)\n→ src/lib/effects/manager.ts\n(petals / snow canvas, localStorage)"]
    Web --> Route["POST /api/upload\nsrc/app/api/upload/route.ts"]
    Route --> Validate["Validate\n100 MB cap + 25-type allowlist"]
    Validate --> Client["src/lib/uploadkon-client.ts\nuploadkonUpload()"]
    Client --> Chunk{"File > 10 MB?"}
    Chunk -- yes --> Slices["10 MB slices\nchunk / chunks / filename / filesize"]
    Chunk -- no --> Single["Single multipart POST"]
    Slices --> Upstream["uploadkon.ir\nKleeja host"]
    Single --> Upstream
    Upstream --> Parse["Parse success message HTML\n(download + delete links)"]
    Parse --> Resp["{ ok, shareUrl, directUrl?, deleteUrl?, note?, raw? }"]
    Resp --> Browser
```

There is no database and no storage of your own — files go straight to the provider. The app is a thin web/API layer over uploadkon.ir.

## API Reference

Base URL: your deployment, e.g. `http://localhost:3000`.

### Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/health` | Service + provider + timestamp. Deploy smoke check. |
| `POST` | `/api/upload` | Guest upload. Multipart `file` (required). Returns share/direct/delete links. |

### `GET /api/health`

```bash
curl http://localhost:3000/api/health
```

```json
{
  "ok": true,
  "service": "uploadkon-api",
  "provider": "https://uploadkon.ir",
  "timestamp": "2026-12-01T12:00:00.000Z"
}
```

### `POST /api/upload`

Multipart form: `file` (required). `expireSeconds` is accepted by the form parser but is a tmpfiles parameter and has no effect on UploadKon.

```bash
curl -F "file=@photo.png" http://localhost:3000/api/upload
```

Success — `200`:

```json
{
  "ok": true,
  "shareUrl": "https://uploadkon.ir/download/...",
  "directUrl": "https://uploadkon.ir/...",
  "deleteUrl": "https://uploadkon.ir/delete/...",
  "note": "Uploaded to UploadKon — guest files are deleted after 15 days.",
  "raw": []
}
```

`shareUrl`, `directUrl` and `deleteUrl` come from the provider's response message; any of them may be absent if the provider returns no link (see [Verification status](#verification-status)). `raw` carries the provider's raw message array for debugging.

### Status codes and errors

| Status | Meaning |
|---|---|
| `200` | Upload accepted (check `shareUrl` — an empty link means the provider gave no result). |
| `400` | `file is required`, or the file extension is not in the provider's 25-type guest list. |
| `413` | File exceeds the UploadKon guest limit of 100 MB. |
| `502` | The upstream provider request failed (`Upload failed` / upstream error). |

Error format:

```json
{ "ok": false, "error": "UploadKon guest limit is 100 MB per file." }
```

### cURL examples

```bash
# Health check
curl http://localhost:3000/api/health

# Upload a file
curl -F "file=@report.pdf" http://localhost:3000/api/upload

# Upload from a script and keep just the share URL
curl -s -F "file=@photo.png" http://localhost:3000/api/upload | python3 -c "import sys,json; print(json.load(sys.stdin).get('shareUrl'))"
```

## Provider protocol

UploadKon is a Persian (Farsi, RTL) Kleeja file/image host. Protocol mapped from the live site's own client code (2026-11-30):

- `POST https://uploadkon.ir/` (the homepage itself), multipart: `file=<blob>`, `submitr=1`, `ajax=1`, header `X-Requested-With: XMLHttpRequest`. Max 25 files, 100 MB each.
- Files over 10 MB use the chunked path (`uploadChunks` in the site's `filedrop.js`): 10 MB slices, same POST, extra fields `chunk`, `chunks`, `filename`, `filesize`.
- Response: JSON array `[{ message_type, message_content }]` — the success message HTML carries the download link (and usually a delete link), rendered by the site's `show_messages()`.
- Guest extensions (25): `gif`, `png`, `jpg`, `jpeg`, `bmp`, `zip`, `rar`, `docx`, `doc`, `pdf`, `psd`, `ppt`, `xls`, `xlsx`, `ppsx`, `iso`, `xml`, `srt`, `7z`, `svg`, `mp3`, `z01`, `z02`, `gz`, `m4a`. No `.txt`.

## Verification status

**VERIFIED — live upload succeeded 2026-12-13.**

A real end-to-end upload from this network returned a share link, a direct link and a delete link: a 9,786-byte PNG uploaded through the app's own UI and again through `POST /api/upload` came back as `https://uploadkon.ir/uploads/…test-photo.png`, and a `GET` of that URL returned `200 image/png`, 9,786 bytes — byte-identical to the file sent. The provider's success message ("photo uploaded successfully") is parsed for the links, as documented in [Provider protocol](#provider-protocol).

Previously unverified (2026-11-30): the upload POST produced no result from datacenter egress — one attempt returned the site's security-system JSON, other attempts HTTP 500 empty. The adapter follows the verified client protocol exactly, and the API still surfaces a failure honestly (502) instead of faking a link.

## Technology Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,typescript,react,docker,github" alt="Technology Stack">
</p>

| Technology | Purpose |
|---|---|
| Next.js 15.5.2 | App Router framework (API routes + UI) |
| TypeScript 5.9 | Application language |
| React 19 | Frontend UI |
| lucide-react | Icons |
| Sileo | Toast notifications |
| Docker | Containerized deployment |
| Render | Hosting (Blueprint) |

## Installation

### Requirements

- Node.js (LTS)
- npm

### 1. Clone the Repository

```bash
git clone https://github.com/raihan-rifat07/UploadKonAPI.git
cd UploadKonAPI
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev      # http://localhost:3000
```

### 4. Production Build

```bash
npm run typecheck
npm run build && npm run start
```

### 5. Docker

```bash
docker build -t uploadkon-api .
docker run -p 3000:3000 uploadkon-api
```

## Environment Variables

`.env.example`:

```env
# Provider (uploadkon.ir). Override only if the provider moves.
UPLOADKON_BASE_URL=https://uploadkon.ir
UPLOADKON_TIMEOUT_MS=120000
```

| Variable | Default | Description |
|---|---|---|
| `UPLOADKON_BASE_URL` | `https://uploadkon.ir` | Provider base URL. |
| `UPLOADKON_TIMEOUT_MS` | `120000` | Upstream request timeout (ms). |

No env vars are required — the provider URL has a sane default.

## Project Structure

```text
UploadKonAPI/
├── docs/
│   ├── banner.png
│   └── screenshots/
│       ├── upload-1440.png
│       ├── upload-progress-1440.png
│       ├── upload-results-1440.png
│       ├── effects-1440.png
│       ├── effects-sakura-1440.png
│       ├── upload-360.png
│       └── effects-360.png
├── public/
│   ├── logo-mark.svg
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── [...slug]/
│   │   │   │   └── route.ts
│   │   │   ├── health/
│   │   │   │   └── route.ts
│   │   │   └── upload/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── effects-toggle.tsx
│   │   ├── file-upload/
│   │   │   ├── FileUpload.tsx
│   │   │   ├── Well.tsx
│   │   │   ├── parts.tsx
│   │   │   ├── useUploadFlow.ts
│   │   │   └── useUploadQueue.ts
│   │   ├── site-shell.tsx
│   │   └── upload-panel.tsx
│   └── lib/
│       ├── effects/
│       │   ├── manager.ts
│       │   ├── sakura/
│       │   └── snow/
│       └── uploadkon-client.ts
├── .env.example
├── .gitignore
├── Dockerfile
├── next-env.d.ts
├── next.config.mjs
├── package.json
├── package-lock.json
├── README.md
├── render.yaml
└── tsconfig.json
```

## Deployment

<a id="deployment"></a>

The application can be deployed as a Docker web service on Render. Blueprint included (`render.yaml`, Docker). No env vars are required — the provider URL has a sane default; see `.env.example` to override it.

### Render Configuration

| Setting | Value |
|---|---|
| Service | `uploadkonapi` (from `render.yaml`) |
| Runtime | Docker |
| Health check | `GET /api/health` |
| Plan | Free |

### Deployment Steps

1. Push the project to GitHub.
2. Create a new Render Web Service from the Blueprint (`render.yaml`).
3. Deploy the service.
4. Test `/api/health` and an upload from a normal network (see [Verification status](#verification-status)).

## Limitations

- **Live upload verified 2026-12-13** (see [Verification status](#verification-status)) — the provider's page structure and security checks can change without notice; the adapter in `src/lib/uploadkon-client.ts` is the one place that needs updating when it does.
- Guest files are deleted after 15 days, and the delete link is the only way to remove one early — keep it safe.
- 25 guest file types only; `.txt` is not one of them.
- The provider's page structure and security checks can change without notice; the adapter in `src/lib/uploadkon-client.ts` is the one place that needs updating when it does.
- This is an independent client/wrapper and is not the official uploadkon.ir site, SDK, or API. Provider behavior, limits, availability, and policies remain controlled by the upstream service.

## Changelog

### v1.1.0 (2026-11-30)

Own distinct UI (Sfile-inspired only) + anchor fix. Warm cream + Fraunces serif + teal accent, 3-step section.

### v1.0.0 (2026-11-30)

Standalone SfileX-style guest uploader, no key. `POST /api/upload` + `GET /api/health`, UploadKon protocol mapped from live client code.

### Unreleased

Cloud dropzone upload UI (well fills with real XHR progress, file queue with status + retry, share/delete links with copy) and background effects (header gear: Off / sakura petals / snowfall + density 20–100). Live upload verified 2026-12-13 (see [Verification status](#verification-status)). Screenshots retaken from the current build.

## Roadmap

- Surface per-chunk progress for large files in the UI.
- Optional multi-file queue (provider allows up to 25 files per batch).

## Contributing

Small, focused PRs: keep the UI warm/minimal, keep every provider claim verifiable against the live site, and never present an unverified upload as tested. Run `npm run typecheck` and `npm run build` before opening a PR.

## License
Copyright (C) 2026 Raihan A. (raihan-rifat07).
Licensed under the GNU Affero General Public License v3.0 (AGPL-3.0). See LICENSE for the full text.

---

<p align="center">
  <strong>UploadKonAPI</strong>
  <br>
  Send a file. Share it anywhere.
  <br><br>
  <a href="https://github.com/raihan-rifat07/UploadKonAPI">GitHub Repository</a>
  <br>
  <sub>Built with Next.js · TypeScript · React</sub>
</p>
