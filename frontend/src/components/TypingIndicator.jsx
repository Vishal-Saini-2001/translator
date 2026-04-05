import { useTranslation } from 'react-i18next'

export function TypingIndicator() {
  const { t } = useTranslation()
  return (
    <div className="flex w-full justify-start">
      <div
        className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
        aria-live="polite"
      >
        <span className="sr-only">{t('assistantTyping')}</span>
        <span className="flex gap-1" aria-hidden>
          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400" />
        </span>
        <span>{t('assistantTyping')}</span>
      </div>
    </div>
  )
}
