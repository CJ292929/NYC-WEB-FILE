'use client'

import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'
import { QuickAction } from '@/types/chat'

interface Props {
  actions: QuickAction[]
  onAction: (action: QuickAction) => void
}

const btnClass =
  'group flex items-start gap-2 px-3.5 py-2 bg-white border border-gray-200 hover:border-primary-600 hover:bg-primary-600 text-primary-700 hover:text-white rounded-xl text-xs font-medium transition-all duration-200 shadow-sm text-left'

export default function QuickActions({ actions, onAction }: Props) {
  return (
    <div className="flex flex-col gap-1.5 mt-2 w-full">
      {actions.map((action, i) => {
        // Booking action — use BookNowButton to open modal directly
        if (action.action === 'book') {
          return (
            <div key={action.id}>
              <BookNowButton
                size="sm"
                variant="primary"
                text={action.label.replace(/^📅\s*/, '')}
                className="w-full justify-center !text-xs !py-2 !px-4"
              />
            </div>
          )
        }

        // Call action — tel: link
        if (action.action === 'call') {
          return (
            <motion.a
              key={action.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              href="tel:+13479970221"
              onClick={() => onAction(action)}
              className={btnClass}
            >
              <span className="flex-1 leading-snug break-words">{action.label}</span>
              <ChevronRight
                size={12}
                className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all flex-shrink-0"
              />
            </motion.a>
          )
        }

        // Label/separator — renders as text, not a clickable button
        if (action.action === 'label') {
          return (
            <p key={action.id} className="text-xs font-semibold text-gray-500 mt-2 mb-0.5 px-1">
              {action.label}
            </p>
          )
        }

        // All other actions
        return (
          <motion.button
            key={action.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            onClick={() => onAction(action)}
            className={`${btnClass} text-left`}
          >
            <span className="flex-1 leading-snug break-words">{action.label}</span>
            <ChevronRight
              size={12}
              className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all flex-shrink-0"
            />
          </motion.button>
        )
      })}
    </div>
  )
}
