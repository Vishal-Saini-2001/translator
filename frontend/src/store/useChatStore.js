import { create } from 'zustand'

function initialUiLocale() {
  if (typeof localStorage === 'undefined') return 'en'
  return localStorage.getItem('uiLocale') === 'hinglish' ? 'hinglish' : 'en'
}

export const useChatStore = create((set) => ({
  messages: [],
  uiLocale: initialUiLocale(),
  /** Index of assistant message currently playing TTS, or null */
  activeSpeechMessageIndex: null,

  setActiveSpeechMessageIndex: (index) => set({ activeSpeechMessageIndex: index }),

  setUiLocale: (locale) => {
    const next = locale === 'hinglish' ? 'hinglish' : 'en'
    localStorage.setItem('uiLocale', next)
    set({ uiLocale: next })
  },

  addMessage: (message) =>
    set((s) => ({ messages: [...s.messages, message] })),

  clearMessages: () => set({ messages: [] }),
}))
