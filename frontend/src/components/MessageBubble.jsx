import { useState, useEffect, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useChatStore } from '../store/useChatStore'
import { markdownToPlainText } from '../lib/markdownToSpeechText'
import { speakPlainText, stopSpeaking, isSpeechSynthesisSupported } from '../lib/speech'

const mdComponents = {
  p: ({ children }) => (
    <p className="mb-2 text-[0.9375rem] leading-relaxed last:mb-0">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mb-2 list-disc space-y-1 pl-5 text-[0.9375rem] last:mb-0">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-2 list-decimal space-y-1 pl-5 text-[0.9375rem] last:mb-0">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-slate-900 dark:text-white">{children}</strong>
  ),
  code: ({ className, children, ...props }) => {
    const inline = !className
    if (inline) {
      return (
        <code
          className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.85em] text-indigo-800 dark:bg-slate-800 dark:text-indigo-200"
          {...props}
        >
          {children}
        </code>
      )
    }
    return (
      <code
        className={`block overflow-x-auto rounded-lg bg-slate-100 p-3 font-mono text-sm dark:bg-slate-900 ${className || ''}`}
        {...props}
      >
        {children}
      </code>
    )
  },
  pre: ({ children }) => (
    <pre className="mb-2 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      {children}
    </pre>
  ),
  h1: ({ children }) => (
    <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-white">{children}</h3>
  ),
  h2: ({ children }) => (
    <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-white">{children}</h3>
  ),
  h3: ({ children }) => (
    <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-white">{children}</h3>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="font-medium text-indigo-600 underline-offset-2 hover:underline dark:text-indigo-400"
      target="_blank"
      rel="noreferrer"
    >
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mb-2 border-l-4 border-indigo-300 pl-3 text-slate-600 dark:border-indigo-600 dark:text-slate-300">
      {children}
    </blockquote>
  ),
}

/**
 * @param {{ role: 'user' | 'assistant', content: string, messageIndex?: number, replyMode?: 'english' | 'hinglish' }} props
 */
export function MessageBubble({ role, content, messageIndex, replyMode }) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const activeSpeechMessageIndex = useChatStore((s) => s.activeSpeechMessageIndex)
  const setActiveSpeechMessageIndex = useChatStore((s) => s.setActiveSpeechMessageIndex)
  const isUser = role === 'user'
  const voiceSupported = isSpeechSynthesisSupported()
  const showVoice =
    !isUser &&
    typeof messageIndex === 'number' &&
    replyMode !== 'hinglish'
  const isThisSpeaking = showVoice && activeSpeechMessageIndex === messageIndex

  useEffect(() => {
    if (!voiceSupported || typeof window === 'undefined') return
    const syn = window.speechSynthesis
    const kick = () => {
      syn.getVoices()
    }
    kick()
    syn.addEventListener('voiceschanged', kick)
    return () => syn.removeEventListener('voiceschanged', kick)
  }, [voiceSupported])

  useEffect(() => {
    return () => {
      if (typeof messageIndex !== 'number') return
      const { activeSpeechMessageIndex: playing, setActiveSpeechMessageIndex } =
        useChatStore.getState()
      if (playing === messageIndex) {
        stopSpeaking()
        setActiveSpeechMessageIndex(null)
      }
    }
  }, [messageIndex])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleListen = useCallback(() => {
    if (!showVoice || !voiceSupported) return
    const plain = markdownToPlainText(content)
    if (!plain) return
    setActiveSpeechMessageIndex(messageIndex)
    speakPlainText(plain, {
      lang: 'en-IN',
      onDone: () => setActiveSpeechMessageIndex(null),
      onError: () => setActiveSpeechMessageIndex(null),
    })
  }, [showVoice, voiceSupported, content, messageIndex, setActiveSpeechMessageIndex])

  const handleStopVoice = useCallback(() => {
    stopSpeaking()
    setActiveSpeechMessageIndex(null)
  }, [setActiveSpeechMessageIndex])

  return (
    <div
      className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[min(100%,42rem)] rounded-2xl px-4 py-3 shadow-sm ${
          isUser
            ? 'bg-indigo-600 text-white'
            : 'border border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
        }`}
      >
        {!isUser && (
          <div className="mb-2 flex flex-wrap justify-end gap-1.5">
            {showVoice && (
              <button
                type="button"
                disabled={!voiceSupported}
                title={!voiceSupported ? t('voiceUnsupported') : undefined}
                onClick={isThisSpeaking ? handleStopVoice : handleListen}
                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                aria-label={isThisSpeaking ? t('stopVoice') : t('listen')}
              >
                {isThisSpeaking ? t('stopVoice') : t('listen')}
              </button>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {copied ? t('copied') : t('copy')}
            </button>
          </div>
        )}
        {isUser ? (
          <p className="whitespace-pre-wrap text-[0.9375rem] leading-relaxed">{content}</p>
        ) : (
          <div className="markdown-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
              {content}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  )
}
