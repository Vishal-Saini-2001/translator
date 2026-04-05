const base = () => {
  const fromEnv = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
  if (fromEnv) return fromEnv
  // Without .env, relative "/ask" would hit the Vite dev server — use API port in dev
  if (import.meta.env.DEV) return 'http://127.0.0.1:3000'
  return ''
}

/**
 * @param {{ query: string, mode: 'english' | 'hinglish' }} body
 * @returns {Promise<{ answer: string }>}
 */
export async function postAsk(body) {
  const url = `${base()}/ask`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    const msg =
      typeof data.error === 'string'
        ? data.error
        : res.statusText || 'Request failed'
    throw new Error(msg)
  }

  if (typeof data.answer !== 'string') {
    throw new Error('Invalid response from server')
  }

  return data
}
