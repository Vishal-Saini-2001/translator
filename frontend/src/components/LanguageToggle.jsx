import { useTranslation } from 'react-i18next'
import i18n from '../i18n'
import { useChatStore } from '../store/useChatStore'

export function LanguageToggle() {
  const { t } = useTranslation()
  const uiLocale = useChatStore((s) => s.uiLocale)
  const setUiLocale = useChatStore((s) => s.setUiLocale)

  const setLang = (next) => {
    setUiLocale(next)
    i18n.changeLanguage(next)
  }

  return (
    <div
      className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
      role="group"
      aria-label={t('language')}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
          uiLocale === 'en'
            ? 'bg-indigo-600 text-white shadow-sm'
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
        }`}
      >
        {t('english')}
      </button>
      <button
        type="button"
        onClick={() => setLang('hinglish')}
        className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
          uiLocale === 'hinglish'
            ? 'bg-indigo-600 text-white shadow-sm'
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
        }`}
      >
        {t('hinglish')}
      </button>
    </div>
  )
}
