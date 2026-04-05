import { useEffect, useRef, useCallback } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Header } from '../components/Header'
import { ChatInput } from '../components/ChatInput'
import { MessageBubble } from '../components/MessageBubble'
import { TypingIndicator } from '../components/TypingIndicator'
import { useChatStore } from '../store/useChatStore'
import { postAsk } from '../api/ask'

export function ChatPage() {
  const { t } = useTranslation()
  const messages = useChatStore((s) => s.messages)
  const addMessage = useChatStore((s) => s.addMessage)
  const uiLocale = useChatStore((s) => s.uiLocale)
  const bottomRef = useRef(null)

  const mutation = useMutation({
    mutationFn: ({ query, mode }) => postAsk({ query, mode }),
  })

  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, mutation.isPending, scrollToBottom])

  const handleSend = async (query) => {
    addMessage({ role: 'user', content: query })
    const mode = uiLocale === 'hinglish' ? 'hinglish' : 'english'
    try {
      const { answer } = await mutation.mutateAsync({ query, mode })
      addMessage({ role: 'assistant', content: answer, replyMode: mode })
    } catch (err) {
      addMessage({
        role: 'assistant',
        content: `**${t('errorPrefix')}:** ${err?.message || 'Unknown error'}`,
        replyMode: mode,
      })
    }
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-slate-50 dark:bg-slate-950">
      <Header />
      <main className="flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-4">
          <div className="mx-auto flex max-w-3xl flex-col gap-4">
            {messages.length === 0 && !mutation.isPending && (
              <p className="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-4 py-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
                {t('emptyState')}
              </p>
            )}
            {messages.map((msg, i) => (
              <MessageBubble
                key={`${i}-${msg.role}`}
                messageIndex={msg.role === 'assistant' ? i : undefined}
                replyMode={msg.role === 'assistant' ? msg.replyMode : undefined}
                role={msg.role}
                content={msg.content}
              />
            ))}
            {mutation.isPending && <TypingIndicator />}
            <div ref={bottomRef} className="h-px w-full shrink-0" aria-hidden />
          </div>
        </div>
        <ChatInput onSend={handleSend} disabled={mutation.isPending} />
      </main>
    </div>
  )
}
