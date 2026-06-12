import { Camera, Download, ScanFace, ShieldCheck } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

interface HeroSectionProps {
  onStart: () => void
}

export function HeroSection({ onStart }: HeroSectionProps) {
  const { t } = useLang()

  const steps = [
    { icon: ScanFace, title: t.step1_title, desc: t.step1_desc },
    { icon: Camera,   title: t.step2_title, desc: t.step2_desc },
    { icon: Download, title: t.step3_title, desc: t.step3_desc },
  ]

  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
      <div aria-hidden="true" className="flex h-24 w-24 items-center justify-center rounded-3xl bg-brand-50">
        <ScanFace className="h-12 w-12 text-brand-600" />
      </div>

      <div className="space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{t.hero_title}</h1>
        <p className="mx-auto max-w-md text-lg text-slate-600">{t.hero_subtitle}</p>
      </div>

      <button
        type="button"
        onClick={onStart}
        className="w-full max-w-sm rounded-2xl bg-brand-600 px-8 py-4 text-xl font-bold text-white shadow-lg shadow-brand-100 transition active:scale-[0.98] hover:bg-brand-700"
      >
        {t.cta}
      </button>

      <div className="w-full max-w-sm rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4 text-left">
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
          {t.how_to_use}
        </p>
        <ol className="space-y-3">
          {steps.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                <step.icon className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-800">{step.title}</span>
                <span className="block text-xs text-slate-500">{step.desc}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <p className="flex items-center gap-1.5 text-xs text-slate-400">
        <ShieldCheck aria-hidden="true" className="h-4 w-4 text-emerald-500" />
        {t.privacy_note}
      </p>
    </section>
  )
}
