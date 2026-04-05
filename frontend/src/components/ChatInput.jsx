import { useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'

export function ChatInput({ onSend, disabled }) {
  const { t } = useTranslation()
  const [value, setValue] = useState('')

  const submit = useCallback(() => {
    const q = value.trim()
    if (!q || disabled) return
    setValue('')
    onSend(q)
  }, [value, disabled, onSend])

  return (
    <div className="border-t border-slate-200 bg-white/90 p-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-3xl gap-2">
        <textarea
          rows={1}
          value={value}
          disabled={disabled}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              submit()
            }
          }}
          placeholder={t('inputPlaceholder')}
          className="max-h-40 min-h-[44px] flex-1 resize-y rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-inner outline-none ring-indigo-500/0 transition-[box-shadow] placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
        <button
          type="button"
          disabled={disabled || !value.trim()}
          onClick={submit}
          className="shrink-0 self-end rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 dark:disabled:bg-slate-700"
        >
          {t('send')}
        </button>
      </div>
    </div>
  )
}
