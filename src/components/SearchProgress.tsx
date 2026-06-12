import { useEffect, useState } from 'react'
import { SkeletonGrid } from './SkeletonGrid'
import { useLang } from '../i18n/LanguageContext'

export function SearchProgress() {
  const { t } = useLang()
  const messages = [t.progress_1, t.progress_2, t.progress_3]
  const [step, setStep] = useState(0)

  useEffect(() => {
    setStep(0)
    const timer = setInterval(
      () => setStep((s) => Math.min(s + 1, messages.length - 1)),
      1600,
    )
    return () => clearInterval(timer)
  }, [messages.length])

  return (
    <section className="flex flex-1 flex-col gap-6" aria-busy="true">
      <div className="flex flex-col items-center gap-3 text-center">
        <span
          aria-hidden="true"
          className="h-12 w-12 animate-spin rounded-full border-4 border-brand-100 border-t-brand-500"
        />
        <p aria-live="polite" className="text-lg font-semibold text-slate-800">
          {messages[step]}
        </p>
        <p className="text-sm text-slate-500">{t.progress_note}</p>
      </div>
      <SkeletonGrid />
    </section>
  )
}
