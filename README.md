# Photo Finder

A simple, mobile-first web app that lets event guests find their photos by scanning or uploading a selfie.

## Tech

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- No router, no state library — one small screen state machine in `src/App.tsx`

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## User flow

Landing → Face scan (camera or upload) → Search settings (accuracy) → Searching → Results / Empty / Error

## Configuration (.env)

Copy `.env.example` to `.env` and fill in:

| Variable | Description |
| --- | --- |
| `VITE_API_BASE_URL` | Face-search backend, e.g. `http://localhost:8000` |
| `VITE_UNIT_NAME` | The `unit_name` sent with every search |
| `VITE_USE_MOCK` | `true` to use mock photos without a backend |
| `VITE_WHATSAPP_NUMBER` | Customer service WhatsApp, digits only with country code, e.g. `6281234567890`. Leave empty to hide the button. |

## Backend API

The app calls `POST {VITE_API_BASE_URL}/faces/search-by-face` with multipart fields `file`, `radius`, `top_k`, `unit_name` (see [src/api/photoApi.ts](src/api/photoApi.ts)).

Accuracy → radius mapping: `high_accuracy` = 0.35, `balanced` = 0.50, `wide_search` = 0.65. `top_k` is fixed at 100. Response items are normalized in `normalizeResults()` — adjust the field names there if the backend schema differs.

## Components

`AppLayout`, `HeroSection`, `FaceScanner`, `SelfieUploader`, `AccuracySelector`, `SearchProgress`, `SkeletonGrid`, `PhotoGallery`, `PhotoCard`, `EmptyState`, `ErrorState`, `DownloadBar` — all in `src/components/`.
