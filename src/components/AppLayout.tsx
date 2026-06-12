import type { ReactNode } from 'react'
import { Camera, MessageCircle } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

const WA_PHONE = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '')

interface AppLayoutProps {
  children: ReactNode
  onHome?: () => void
}

export function AppLayout({ children, onHome }: AppLayoutProps) {
  const { lang, setLang, t } = useLang()

  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between px-4">
          <button
            type="button"
            onClick={onHome}
            className="flex items-center gap-2 rounded-lg px-2 py-1 text-lg font-bold text-slate-800"
            aria-label={t.home_label}
          >
            <Camera aria-hidden="true" className="h-6 w-6 text-brand-600" />
            {t.app_name}
          </button>

          {/* Language toggle */}
          <div className="flex items-center rounded-full border border-slate-200 p-0.5 text-sm font-semibold">
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`rounded-full px-3 py-1 transition ${
                lang === 'id'
                  ? 'bg-brand-600 text-white'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-3 py-1 transition ${
                lang === 'en'
                  ? 'bg-brand-600 text-white'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 pb-6 pt-6">
        {children}
      </main>

      {WA_PHONE && (
        <footer className="border-t border-slate-100 py-4 text-center">
          <a
            href={`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(t.wa_message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            {t.wa_label}
          </a>
        </footer>
      )}
    </div>
  )
}
