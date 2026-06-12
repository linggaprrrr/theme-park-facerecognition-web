import { TriangleAlert } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

interface ErrorStateProps {
  onRetry: () => void
  onStartOver: () => void
}

export function ErrorState({ onRetry, onStartOver }: ErrorStateProps) {
  const { t } = useLang()

  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-6 text-center" role="alert">
      <span aria-hidden="true" className="flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-50">
        <TriangleAlert className="h-10 w-10 text-amber-500" />
      </span>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900">{t.error_title}</h1>
        <p className="mx-auto max-w-sm text-slate-600">{t.error_subtitle}</p>
      </div>
      <div className="flex w-full max-w-sm flex-col gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="rounded-2xl bg-brand-600 px-6 py-4 text-lg font-bold text-white transition active:scale-[0.98] hover:bg-brand-700"
        >
          {t.retry}
        </button>
        <button
          type="button"
          onClick={onStartOver}
          className="rounded-2xl border-2 border-slate-200 px-6 py-3.5 text-lg font-semibold text-slate-700 transition active:scale-[0.98] hover:bg-slate-50"
        >
          {t.start_over}
        </button>
      </div>
    </section>
  )
}
