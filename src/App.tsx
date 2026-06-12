import { useCallback, useState } from 'react'
import { Lock, PartyPopper } from 'lucide-react'
import { AppLayout } from './components/AppLayout'
import { HeroSection } from './components/HeroSection'
import { FaceScanner } from './components/FaceScanner'
import { AccuracySelector } from './components/AccuracySelector'
import { SearchProgress } from './components/SearchProgress'
import { PhotoGallery } from './components/PhotoGallery'
import { DownloadBar } from './components/DownloadBar'
import { EmptyState } from './components/EmptyState'
import { ErrorState } from './components/ErrorState'
import { downloadPhoto, downloadSelectedPhotos, searchPhotos } from './api/photoApi'
import { useLang } from './i18n/LanguageContext'
import type { AccuracyMode, AppScreen, MatchedPhoto } from './types'

export default function App() {
  const { t } = useLang()
  const [screen, setScreen] = useState<AppScreen>('landing')
  const [selfieBlob, setSelfieBlob] = useState<Blob | null>(null)
  const [accuracy, setAccuracy] = useState<AccuracyMode>('balanced')
  const [photos, setPhotos] = useState<MatchedPhoto[]>([])
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [searchFailed, setSearchFailed] = useState(false)
  const [downloading, setDownloading] = useState(false)

  const goHome = () => {
    setScreen('landing')
    setSelfieBlob(null)
    setPhotos([])
    setSelectedIds(new Set())
    setSearchFailed(false)
  }

  const runSearch = useCallback(async (blob: Blob, mode: AccuracyMode) => {
    setScreen('searching')
    setSearchFailed(false)
    try {
      const result = await searchPhotos({ selfie: blob, accuracyMode: mode })
      setPhotos(result.photos)
      setSelectedIds(new Set())
      setScreen('results')
    } catch {
      setSearchFailed(true)
      setScreen('results')
    }
  }, [])

  const toggleSelected = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const download = async (targets: MatchedPhoto[]) => {
    setDownloading(true)
    try {
      if (targets.length === 1) await downloadPhoto(targets[0])
      else await downloadSelectedPhotos(targets)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <AppLayout onHome={goHome}>
      {screen === 'landing' && <HeroSection onStart={() => setScreen('scan')} />}

      {screen === 'scan' && (
        <section className="flex flex-1 flex-col gap-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{t.scan_title}</h1>
            <p className="mt-1 text-sm text-slate-500">{t.scan_subtitle}</p>
          </div>

          <FaceScanner
            onCapture={(blob) => setSelfieBlob(blob)}
            onClear={() => setSelfieBlob(null)}
          />

          <div>
            <h2 className="mb-3 text-lg font-bold text-slate-900">{t.accuracy_heading}</h2>
            <AccuracySelector value={accuracy} onChange={setAccuracy} />
          </div>

          <div className="space-y-2">
            <button
              type="button"
              disabled={selfieBlob === null}
              onClick={() => selfieBlob && void runSearch(selfieBlob, accuracy)}
              className="w-full rounded-2xl bg-brand-600 py-4 text-lg font-bold text-white transition active:scale-[0.98] hover:bg-brand-700 disabled:bg-slate-200 disabled:text-slate-400"
            >
              {selfieBlob ? t.search_btn : t.search_btn_disabled}
            </button>
            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
              <Lock className="h-3.5 w-3.5" /> {t.privacy_selfie}
            </p>
          </div>
        </section>
      )}

      {screen === 'searching' && <SearchProgress />}

      {screen === 'results' && searchFailed && (
        <ErrorState
          onRetry={() => selfieBlob && void runSearch(selfieBlob, accuracy)}
          onStartOver={goHome}
        />
      )}

      {screen === 'results' && !searchFailed && photos.length === 0 && (
        <EmptyState
          onTryAnotherSelfie={() => { setSelfieBlob(null); setScreen('scan') }}
          onWiderSearch={() => {
            const next: AccuracyMode = 'wide_search'
            setAccuracy(next)
            if (selfieBlob) void runSearch(selfieBlob, next)
          }}
        />
      )}

      {screen === 'results' && !searchFailed && photos.length > 0 && (
        <section className="flex flex-1 flex-col gap-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
                {t.found_title} <PartyPopper aria-hidden="true" className="h-6 w-6 text-amber-500" />
              </h1>
              <p className="text-slate-600">{t.found_subtitle(photos.length)}</p>
            </div>
            <button
              type="button"
              onClick={() => { setSelfieBlob(null); setScreen('scan') }}
              className="shrink-0 rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              {t.search_again}
            </button>
          </div>
          <PhotoGallery photos={photos} selectedIds={selectedIds} onToggle={toggleSelected} />
          <DownloadBar
            selectedCount={selectedIds.size}
            totalCount={photos.length}
            downloading={downloading}
            onDownloadSelected={() => void download(photos.filter((p) => selectedIds.has(p.id)))}
            onDownloadAll={() => void download(photos)}
          />
        </section>
      )}
    </AppLayout>
  )
}
