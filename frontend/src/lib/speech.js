let speechGeneration = 0

/**
 * @param {string} text
 * @param {{ lang?: string, rate?: number, onDone?: () => void, onError?: () => void }} opts
 */
export function speakPlainText(text, opts = {}) {
  const { lang = 'en-IN', rate = 0.92, onDone, onError } = opts

  if (typeof window === 'undefined' || !window.speechSynthesis) {
    onError?.()
    return
  }

  const trimmed = text?.trim()
  if (!trimmed) {
    onDone?.()
    return
  }

  speechGeneration += 1
  const gen = speechGeneration
  window.speechSynthesis.cancel()

  const utter = new SpeechSynthesisUtterance(trimmed)
  utter.lang = lang
  utter.rate = rate

  const voices = window.speechSynthesis.getVoices()
  const prefix = lang.slice(0, 2).toLowerCase()
  const voice =
    voices.find((v) => (v.lang || '').toLowerCase().replace('_', '-').startsWith(prefix)) ||
    voices.find((v) => v.default) ||
    voices[0]
  if (voice) utter.voice = voice

  utter.onend = () => {
    if (gen === speechGeneration) onDone?.()
  }
  utter.onerror = () => {
    if (gen === speechGeneration) onError?.()
  }

  window.speechSynthesis.speak(utter)
}

export function stopSpeaking() {
  speechGeneration += 1
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
}

export function isSpeechSynthesisSupported() {
  return typeof window !== 'undefined' && typeof window.speechSynthesis !== 'undefined'
}
