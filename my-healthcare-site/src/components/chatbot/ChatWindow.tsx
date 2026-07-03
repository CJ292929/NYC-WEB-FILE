'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, MessageCircle } from 'lucide-react'
import Image from 'next/image'
import { ChatMessage as ChatMessageType, QuickAction } from '@/types/chat'
import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'
import BookNowButton from '@/components/BookNowButton'

interface Props {
  isOpen: boolean
  onClose: () => void
  messages: ChatMessageType[]
  isTyping: boolean
  onSendMessage: (message: string) => void
  onAction: (action: QuickAction) => void
  isOnline: boolean
  conversationStarted: boolean
}

export default function ChatWindow({
  isOpen,
  onClose,
  messages,
  isTyping,
  onSendMessage,
  onAction,
  isOnline: _isOnline,
  conversationStarted,
}: Props) {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const isInitialState =
    !conversationStarted &&
    messages.length <= 1 &&
    messages.every(m => m.type === 'bot')

  const initialActions = isInitialState ? messages[0]?.actions : undefined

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

  // Focus input when switching from initial state to conversation
  useEffect(() => {
    if (!isInitialState && isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80)
    }
  }, [isInitialState, isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="w-[340px] max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 origin-bottom-right"
          style={{
            height: isInitialState ? 'auto' : '520px',
            maxHeight: 'calc(100vh - 8rem)',
          }}
          role="dialog"
          aria-label="NYC Home Rehab chat assistant"
          aria-modal="true"
        >
          {/* ── Header ─────────────────────────────────────────────────────── */}
          <div className="flex-shrink-0 bg-white border-b border-gray-100 px-3.5 py-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative flex-shrink-0">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200 bg-primary-50 flex items-center justify-center">
                    <Image
                      src="/images/logo.png"
                      alt="NYC Home Rehab"
                      width={28}
                      height={28}
                      className="object-contain p-0.5"
                    />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white bg-green-400" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest leading-none mb-0.5">
                    Chat with
                  </p>
                  <p className="text-[15px] font-bold text-primary-700 leading-tight">
                    NYC Home Rehab
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
                aria-label="Close chat"
              >
                <X size={15} className="text-gray-500" />
              </button>
            </div>
          </div>

          {/* ── Language strip ─────────────────────────────────────────────── */}
          <div className="flex-shrink-0 bg-gray-50 border-b border-gray-100 py-1.5 px-3.5 text-center">
            <p className="text-[12px] text-gray-500">Chat with us in any language</p>
          </div>

          {/* ── Messages ───────────────────────────────────────────────────── */}
          <div
            className="overflow-y-auto p-3"
            style={{
              minHeight: isInitialState ? '120px' : undefined,
              flex: isInitialState ? 'none' : '1 1 0',
            }}
            role="log"
            aria-live="polite"
            aria-label="Chat messages"
          >
            {messages.map(msg => (
              <ChatMessage
                key={msg.id}
                message={isInitialState ? { ...msg, actions: undefined } : msg}
                onAction={onAction}
              />
            ))}

            {/* "Select an option" hint shown in initial state */}
            {isInitialState && !isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 mb-1"
              >
                <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0 border border-gray-200 bg-primary-50 flex items-center justify-center">
                  <Image
                    src="/images/logo.png"
                    alt=""
                    width={22}
                    height={22}
                    className="object-contain p-0.5"
                  />
                </div>
                <div className="bg-gray-100 px-4 py-2.5 rounded-2xl rounded-tl-sm text-sm text-gray-700">
                  Select an option to get started
                </div>
              </motion.div>
            )}

            {/* Typing indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2 mb-3"
              >
                <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center flex-shrink-0 border border-gray-200 overflow-hidden p-0.5">
                  <Image src="/images/logo.png" alt="" width={20} height={20} className="object-contain" />
                </div>
                <div className="bg-white border border-gray-100 shadow-sm px-4 py-3 rounded-2xl rounded-tl-sm">
                  <div className="flex gap-1 items-center h-4">
                    {[0, 1, 2].map(i => (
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

          {/* ── Initial CTA buttons OR conversation input ──────────────────── */}
          {isInitialState && initialActions ? (
            <div className="flex-shrink-0 px-3 pb-3 pt-2.5 flex flex-col gap-2">
              {initialActions.map((action, i) => {
                if (action.action === 'book') {
                  return (
                    <motion.div
                      key={action.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                    >
                      <BookNowButton
                        size="md"
                        variant="primary"
                        text="Book Appointment"
                        className="w-full !justify-center !rounded-xl !py-3.5 !font-semibold !text-[15px]"
                      />
                    </motion.div>
                  )
                }

                if (action.action === 'ask') {
                  return (
                    <motion.button
                      key={action.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onAction(action)}
                      className="w-full py-3.5 px-6 rounded-xl border-2 border-primary-600 text-primary-700 font-semibold text-[15px] bg-white hover:bg-primary-50 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={16} />
                      Ask a Question
                    </motion.button>
                  )
                }

                return (
                  <motion.button
                    key={action.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onAction(action)}
                    className="w-full py-3.5 px-6 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    {action.label}
                  </motion.button>
                )
              })}

              <p className="text-center text-[11px] text-gray-400 mt-0.5">
                Powered by{' '}
                <span className="font-semibold text-gray-500">NYC Home Rehab PT</span>
              </p>
            </div>
          ) : (
            <ChatInput
              ref={inputRef}
              onSend={onSendMessage}
              disabled={isTyping}
              placeholder="Type your question about NYC Home Rehab..."
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
