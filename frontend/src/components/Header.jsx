import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LanguageToggle } from './LanguageToggle'

const STORAGE_KEY = 'theme'

function readTheme() {
  if (typeof localStorage === 'undefined') return 'light'
  const v = localStorage.getItem(STORAGE_KEY)
  if (v === 'dark' || v === 'light') return v
  if (typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches)
    return 'dark'
  return 'light'
}

function applyTheme(mode) {
  const root = document.documentElement
  if (mode === 'dark') root.classList.add('dark')
  else root.classList.remove('dark')
  localStorage.setItem(STORAGE_KEY, mode)
}

export function Header() {
  const { t } = useTranslation()
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  return (
    <header className="flex shrink-0 flex-col gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-left">
        <h1 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
          {t('appTitle')}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">{t('subtitle')}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <LanguageToggle />
        <button
          type="button"
          onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          aria-label={t('themeToggle')}
        >
          {theme === 'dark' ? t('themeLight') : t('themeDark')}
        </button>
      </div>
    </header>
  )
}
