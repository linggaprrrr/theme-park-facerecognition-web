import { Check, Search, Star, Target } from 'lucide-react'
import type { AccuracyMode } from '../types'
import { useLang } from '../i18n/LanguageContext'

interface AccuracySelectorProps {
  value: AccuracyMode
  onChange: (mode: AccuracyMode) => void
}

export function AccuracySelector({ value, onChange }: AccuracySelectorProps) {
  const { t } = useLang()

  const options = [
    {
      mode: 'high_accuracy' as AccuracyMode,
      title: t.high_accuracy_title,
      description: t.high_accuracy_desc,
      icon: Target,
    },
    {
      mode: 'balanced' as AccuracyMode,
      title: t.balanced_title,
      description: t.balanced_desc,
      icon: Star,
      badge: t.balanced_badge,
    },
    {
      mode: 'wide_search' as AccuracyMode,
      title: t.wide_title,
      description: t.wide_desc,
      icon: Search,
    },
  ]

  return (
    <div role="radiogroup" aria-label={t.accuracy_heading} className="flex flex-col gap-3">
      {options.map((option) => {
        const selected = option.mode === value
        return (
          <button
            key={option.mode}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.mode)}
            className={`flex items-start gap-4 rounded-2xl border-2 p-4 text-left transition active:scale-[0.99] ${
              selected
                ? 'border-brand-500 bg-brand-50'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                selected ? 'bg-brand-100 text-brand-600' : 'bg-slate-100 text-slate-500'
              }`}
            >
              <option.icon className="h-5 w-5" />
            </span>
            <span className="flex-1">
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-lg font-bold text-slate-900">{option.title}</span>
                {option.badge && (
                  <span className="rounded-full bg-brand-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                    {option.badge}
                  </span>
                )}
              </span>
              <span className="mt-0.5 block text-slate-600">{option.description}</span>
            </span>
            <span
              aria-hidden="true"
              className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                selected ? 'border-brand-500 bg-brand-500 text-white' : 'border-slate-300'
              }`}
            >
              {selected && <Check className="h-4 w-4" />}
            </span>
          </button>
        )
      })}
    </div>
  )
}
