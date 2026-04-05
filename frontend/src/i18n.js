import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import hinglish from './locales/hinglish.json'

function initialLng() {
  if (typeof localStorage === 'undefined') return 'en'
  return localStorage.getItem('uiLocale') === 'hinglish' ? 'hinglish' : 'en'
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hinglish: { translation: hinglish },
  },
  lng: initialLng(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
