import { Check } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import type { MatchedPhoto } from '../types'

const BADGE_STYLES: Record<MatchedPhoto['matchLevel'], string> = {
  best: 'bg-emerald-500 text-white',
  similar: 'bg-amber-400 text-amber-950',
  possible: 'bg-slate-200 text-slate-700',
}

interface PhotoCardProps {
  photo: MatchedPhoto
  selected: boolean
  onToggle: (id: string) => void
}

export function PhotoCard({ photo, selected, onToggle }: PhotoCardProps) {
  const { t } = useLang()

  const matchLabels = {
    best: t.match_best,
    similar: t.match_similar,
    possible: t.match_possible,
  }

  const label = matchLabels[photo.matchLevel]

  return (
    <button
      type="button"
      onClick={() => onToggle(photo.id)}
      aria-pressed={selected}
      aria-label={`${label}${selected ? ', dipilih' : ''}`}
      className={`group relative block w-full overflow-hidden rounded-2xl bg-slate-100 transition active:scale-[0.98] ${
        selected ? 'ring-4 ring-brand-500' : ''
      }`}
    >
      <img
        src={photo.thumbnailUrl}
        alt=""
        loading="lazy"
        decoding="async"
        className="aspect-[3/2] w-full object-cover"
      />
      <span className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-xs font-bold ${BADGE_STYLES[photo.matchLevel]}`}>
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full border-2 transition ${
          selected
            ? 'border-brand-500 bg-brand-500 text-white'
            : 'border-white bg-black/30 text-transparent'
        }`}
      >
        <Check className="h-4 w-4" />
      </span>
    </button>
  )
}
