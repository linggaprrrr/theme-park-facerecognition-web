import { Lightbulb, ScanFace, Search, SearchX } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

interface EmptyStateProps {
  onTryAnotherSelfie: () => void
  onWiderSearch: () => void
}

export function EmptyState({ onTryAnotherSelfie, onWiderSearch }: EmptyStateProps) {
  const { t } = useLang()

  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
      <span aria-hidden="true" className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100">
        <SearchX className="h-10 w-10 text-slate-400" />
      </span>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900">{t.empty_title}</h1>
        <p className="mx-auto max-w-sm text-slate-600">{t.empty_subtitle}</p>
      </div>
      <ul className="w-full max-w-sm space-y-2 text-left text-slate-700">
        <li className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
          <ScanFace aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-600" /> {t.tip_selfie}
        </li>
        <li className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
          <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-600" /> {t.tip_wider}
        </li>
        <li className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
          <Lightbulb aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-600" /> {t.tip_clear}
        </li>
      </ul>
      <div className="flex w-full max-w-sm flex-col gap-3">
        <button
          type="button"
          onClick={onWiderSearch}
          className="rounded-2xl bg-brand-600 px-6 py-4 text-lg font-bold text-white transition active:scale-[0.98] hover:bg-brand-700"
        >
          {t.btn_wider}
        </button>
        <button
          type="button"
          onClick={onTryAnotherSelfie}
          className="rounded-2xl border-2 border-slate-200 px-6 py-3.5 text-lg font-semibold text-slate-700 transition active:scale-[0.98] hover:bg-slate-50"
        >
          {t.btn_selfie}
        </button>
      </div>
    </section>
  )
}
