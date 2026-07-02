'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ChatMessage as ChatMessageType, QuickAction } from '@/types/chat'
import QuickActions from './QuickActions'

interface Props {
  message: ChatMessageType
  onAction: (action: QuickAction) => void
}

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date)
}

export default function ChatMessage({ message, onAction }: Props) {
  const isBot = message.type === 'bot'
  const time = formatTime(new Date(message.timestamp))

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex ${isBot ? 'items-start gap-2' : 'justify-end'} mb-3`}
    >
      {/* Bot avatar */}
      {isBot && (
        <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 border border-gray-200 overflow-hidden p-0.5">
          <Image
            src="/images/logo.png"
            alt="NYC Home Rehab"
            width={20}
            height={20}
            className="object-contain"
          />
        </div>
      )}

      <div className={`flex flex-col ${isBot ? 'items-start' : 'items-end'} max-w-[85%]`}>
        <div
          className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed break-words ${
            isBot
              ? 'bg-white text-primary-700 rounded-tl-sm shadow-sm border border-gray-100'
              : 'bg-primary-600 text-white rounded-tr-sm shadow-md'
          }`}
        >
          {/* Support \n line breaks in message content */}
          {message.content.split('\n').map((line, i) => (
            <p key={i} className={i > 0 ? 'mt-1' : ''}>
              {line}
            </p>
          ))}
        </div>

        <span className="text-[10px] text-gray-400 mt-1 px-1">{time}</span>

        {isBot && message.actions && message.actions.length > 0 && (
          <QuickActions actions={message.actions} onAction={onAction} />
        )}
      </div>
    </motion.div>
  )
}
