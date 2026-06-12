import type { AccuracyMode, MatchedPhoto, MatchLevel, SearchResult } from '../types'

// ---------------------------------------------------------------------------
// API layer — talks to the face-search backend:
//   POST {VITE_API_BASE_URL}/faces/search-by-face
//   multipart fields: file, radius, top_k, unit_name
// Set VITE_USE_MOCK=true in .env to develop without the backend.
// ---------------------------------------------------------------------------

const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000').replace(/\/$/, '')
const UNIT_NAME = import.meta.env.VITE_UNIT_NAME ?? ''
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

/** Accuracy modes map to the search radius: smaller radius = stricter match. */
const RADIUS_BY_MODE: Record<AccuracyMode, number> = {
  high_accuracy: 0.35,
  balanced: 0.5,
  wide_search: 0.65,
}

const TOP_K = 100

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Search event photos that match the visitor's selfie. */
export async function searchPhotos(params: {
  selfie: Blob
  accuracyMode: AccuracyMode
}): Promise<SearchResult> {
  if (USE_MOCK) {
    await delay(2200)
    return { photos: mockPhotos(params.accuracyMode) }
  }

  const radius = RADIUS_BY_MODE[params.accuracyMode]
  const body = new FormData()
  body.append('file', params.selfie, 'selfie.jpg')
  body.append('radius', radius.toFixed(2))
  body.append('top_k', String(TOP_K))
  body.append('unit_name', UNIT_NAME)

  const res = await fetch(`${API_BASE}/faces/search-by-face`, { method: 'POST', body })
  if (!res.ok) throw new Error(`Search failed (${res.status})`)
  const data: SearchResponse = await res.json()
  if (data.status !== 'success') throw new Error(data.message || 'Search failed')
  return { photos: (data.data ?? []).map(toMatchedPhoto) }
}

/** Backend response for POST /faces/search-by-face. */
interface SearchResponse {
  status_code: number
  status: string
  message: string
  data: SearchResultItem[]
  total_items: number
}

interface SearchResultItem {
  photo_face_id: string
  photo_id: string
  filename: string
  original_path: string
  thumbnail_path: string
  similarity: number
  uploaded_at: string
  unit_name: string
  outlet_name: string
  photo_price: number
}

function toMatchedPhoto(item: SearchResultItem): MatchedPhoto {
  return {
    id: item.photo_face_id || item.photo_id,
    url: absoluteUrl(item.original_path),
    thumbnailUrl: absoluteUrl(item.thumbnail_path || item.original_path),
    matchLevel: matchLevelFromSimilarity(item.similarity),
    filename: item.filename,
    similarity: item.similarity,
    price: item.photo_price,
    outletName: item.outlet_name,
    takenAt: item.uploaded_at,
  }
}

function absoluteUrl(path: string): string {
  return path.startsWith('http') ? path : `${API_BASE}/${path.replace(/^\//, '')}`
}

/** Higher similarity = closer face match. */
function matchLevelFromSimilarity(similarity: number | undefined): MatchLevel {
  if (similarity === undefined) return 'similar'
  if (similarity >= 0.75) return 'best'
  if (similarity >= 0.6) return 'similar'
  return 'possible'
}

/** Download one photo in full resolution. */
export async function downloadPhoto(photo: MatchedPhoto): Promise<void> {
  const res = await fetch(photo.url)
  if (!res.ok) throw new Error('Download failed')
  const blob = await res.blob()
  triggerBrowserDownload(blob, photo.filename || `${photo.id}.jpg`)
}

/** Download several photos, one after another so mobile browsers keep up. */
export async function downloadSelectedPhotos(photos: MatchedPhoto[]): Promise<void> {
  for (const photo of photos) {
    await downloadPhoto(photo)
    await delay(350)
  }
}

function triggerBrowserDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

function mockPhotos(accuracyMode: AccuracyMode): MatchedPhoto[] {
  const counts: Record<AccuracyMode, number> = {
    high_accuracy: 6,
    balanced: 12,
    wide_search: 20,
  }
  return Array.from({ length: counts[accuracyMode] }, (_, i) => {
    const matchLevel: MatchLevel = i < 4 ? 'best' : i < 9 ? 'similar' : 'possible'
    const seed = 100 + i * 7
    return {
      id: `photo-${i + 1}`,
      url: `https://picsum.photos/seed/${seed}/1200/800`,
      thumbnailUrl: `https://picsum.photos/seed/${seed}/600/400`,
      matchLevel,
      filename: `IMG_${String(i + 1).padStart(3, '0')}.jpg`,
      similarity: 0.9 - i * 0.03,
      price: 25000,
      outletName: 'Main Gate Studio',
    }
  })
}
