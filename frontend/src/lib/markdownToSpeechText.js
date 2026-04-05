/**
 * Strip common Markdown so TTS reads natural sentences (not markup).
 */
export function markdownToPlainText(md) {
  if (!md) return ''
  let s = String(md)

  s = s.replace(/```[\s\S]*?```/g, ' ')
  s = s.replace(/`([^`]+)`/g, '$1')
  s = s.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
  s = s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  s = s.replace(/^#{1,6}\s+/gm, '')
  s = s.replace(/^\s*[-*+]\s+/gm, '')
  s = s.replace(/^\s*\d+\.\s+/gm, '')
  s = s.replace(/\*\*([^*]+)\*\*/g, '$1')
  s = s.replace(/\*([^*]+)\*/g, '$1')
  s = s.replace(/_{1,2}([^_]+)_{1,2}/g, '$1')
  s = s.replace(/\*\*/g, '')
  s = s.replace(/\*|#/g, '')
  s = s.replace(/\s+/g, ' ')

  return s.trim()
}
