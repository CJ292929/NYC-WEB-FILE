'use client'

import { forwardRef, useState, useRef, useCallback, useEffect, KeyboardEvent } from 'react'
import { Send } from 'lucide-react'

interface Props {
  onSend: (message: string) => void
  disabled?: boolean
  placeholder?: string
}

const ChatInput = forwardRef<HTMLTextAreaElement, Props>(function ChatInput(
  { onSend, disabled, placeholder = 'Type your question about NYC Home Rehab...' },
  forwardedRef
) {
  const [value, setValue] = useState('')
  const localRef = useRef<HTMLTextAreaElement>(null)

  // Merge forwarded ref + local ref so we can access the element internally
  const setRef = useCallback(
    (el: HTMLTextAreaElement | null) => {
      (localRef as React.MutableRefObject<HTMLTextAreaElement | null>).current = el
      if (typeof forwardedRef === 'function') forwardedRef(el)
      else if (forwardedRef) (forwardedRef as React.MutableRefObject<HTMLTextAreaElement | null>).current = el
    },
    [forwardedRef]
  )

  // Auto-resize textarea as content grows
  useEffect(() => {
    const el = localRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 96)}px`
  }, [value])

  const handleSend = () => {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
    if (localRef.current) localRef.current.style.height = 'auto'
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex-shrink-0 bg-white border-t border-gray-100 p-3">
      <div className="flex items-end gap-2">
        <textarea
          ref={setRef}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          maxLength={500}
          autoFocus
          className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-primary-700 placeholder-gray-400 focus:outline-none focus:border-accent-400 focus:ring-2 focus:ring-accent-400/20 focus:bg-white resize-none transition-all disabled:opacity-50 overflow-y-auto"
          style={{ minHeight: '42px', maxHeight: '96px' }}
          aria-label="Type your message"
        />
        <button
          onClick={handleSend}
          disabled={!value.trim() || disabled}
          className="w-11 h-11 bg-primary-600 hover:bg-accent-500 disabled:bg-gray-200 disabled:cursor-not-allowed text-white hover:text-primary-700 disabled:text-gray-400 rounded-xl flex items-center justify-center transition-all flex-shrink-0 hover:scale-105 active:scale-95 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-accent-400"
          aria-label="Send message"
        >
          <Send size={17} />
        </button>
      </div>
      <div className="flex items-center justify-between mt-1.5 px-1">
        <p className="text-[10px] text-gray-400">
          <kbd className="px-1 py-0.5 bg-gray-100 rounded text-[9px] font-sans">Enter</kbd>
          {' '}to send &bull; Shift+Enter for new line
        </p>
        {value.length > 400 && (
          <span className="text-[10px] text-gray-400">{value.length}/500</span>
        )}
      </div>
    </div>
  )
})

export default ChatInput
