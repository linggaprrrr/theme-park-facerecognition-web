import { useLang } from '../i18n/LanguageContext'

interface DownloadBarProps {
  selectedCount: number
  totalCount: number
  downloading: boolean
  onDownloadSelected: () => void
  onDownloadAll: () => void
}

export function DownloadBar({
  selectedCount,
  totalCount,
  downloading,
  onDownloadSelected,
  onDownloadAll,
}: DownloadBarProps) {
  const { t } = useLang()

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-3xl items-center gap-3 px-4 py-3">
        <button
          type="button"
          onClick={onDownloadSelected}
          disabled={selectedCount === 0 || downloading}
          className="flex-1 rounded-2xl bg-brand-600 px-4 py-3.5 text-base font-bold text-white transition active:scale-[0.98] hover:bg-brand-700 disabled:bg-slate-200 disabled:text-slate-400"
        >
          {downloading
            ? t.downloading
            : selectedCount > 0
              ? t.download_selected(selectedCount)
              : t.download_hint}
        </button>
        <button
          type="button"
          onClick={onDownloadAll}
          disabled={downloading}
          className="rounded-2xl border-2 border-slate-200 px-4 py-3 text-base font-semibold text-slate-700 transition active:scale-[0.98] hover:bg-slate-50 disabled:opacity-50"
        >
          {t.download_all(totalCount)}
        </button>
      </div>
    </div>
  )
}
