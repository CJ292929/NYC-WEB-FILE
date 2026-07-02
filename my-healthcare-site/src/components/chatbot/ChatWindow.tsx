'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import Image from 'next/image'
import { ChatMessage as ChatMessageType, QuickAction } from '@/types/chat'
import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'

interface Props {
  isOpen: boolean
  onClose: () => void
  messages: ChatMessageType[]
  isTyping: boolean
  onSendMessage: (message: string) => void
  onAction: (action: QuickAction) => void
  isOnline: boolean
}

export default function ChatWindow({
  isOpen,
  onClose,
  messages,
  isTyping,
  onSendMessage,
  onAction,
  isOnline,
}: Props) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          // Sized but NOT self-positioned — parent ChatBot fixed container controls placement
          className="w-[420px] max-w-[calc(100vw-3rem)] h-[620px] max-h-[calc(100vh-12rem)] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 origin-bottom-right"
          role="dialog"
          aria-label="NYC Home Rehab chat assistant"
          aria-modal="true"
        >
          {/* ── Header ─────────────────────────────────────────────────────── */}
          <div className="flex-shrink-0 bg-primary-700 px-4 py-3.5 relative overflow-hidden">
            {/* Decorative gold glow */}
            <div className="absolute top-0 right-0 w-28 h-28 bg-accent-500/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Avatar with live status dot */}
                <div className="relative flex-shrink-0">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border-2 border-white/20 overflow-hidden p-1">
                    <Image
                      src="/images/logo.png"
                      alt="NYC Home Rehab"
                      width={28}
                      height={28}
                      className="object-contain"
                    />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-primary-700 bg-green-400 animate-pulse" />
                </div>

                {/* Agent info */}
                <div>
                  <div className="font-semibold text-sm text-white leading-tight">
                    NYC Home Rehab
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-green-400" />
                    <span className="text-xs text-white/70 leading-none">
                      AI Assistant • Always Available
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-white/30"
                aria-label="Close chat"
              >
                <X size={16} className="text-white" />
              </button>
            </div>
          </div>

          {/* ── Messages ───────────────────────────────────────────────────── */}
          <div
            className="flex-1 min-h-0 overflow-y-auto p-4 bg-gray-50/50 chat-scroll"
            role="log"
            aria-live="polite"
            aria-label="Chat messages"
          >
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} onAction={onAction} />
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2 mb-3"
              >
                <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center flex-shrink-0 border border-gray-200 overflow-hidden p-0.5">
                  <Image
                    src="/images/logo.png"
                    alt="NYC Home Rehab"
                    width={20}
                    height={20}
                    className="object-contain"
                  />
                </div>
                <div className="bg-white border border-gray-100 shadow-sm px-4 py-3 rounded-2xl rounded-tl-sm">
                  <div className="flex gap-1 items-center h-4">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* ── Input ──────────────────────────────────────────────────────── */}
          <ChatInput onSend={onSendMessage} disabled={isTyping} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
