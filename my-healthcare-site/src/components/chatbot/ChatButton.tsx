'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'

interface Props {
  isOpen: boolean
  onClick: () => void
  hasNotification?: boolean
}

export default function ChatButton({ isOpen, onClick, hasNotification = false }: Props) {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <div className="relative">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            className="absolute right-full top-1/2 -translate-y-1/2 mr-3 bg-primary-700 text-white text-xs font-medium px-3 py-2 rounded-lg shadow-lg whitespace-nowrap pointer-events-none"
          >
            Need help? Chat with us
            <span className="absolute top-1/2 -translate-y-1/2 left-full w-0 h-0 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-primary-700" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pulse ring — only when notification active */}
      {!isOpen && hasNotification && (
        <span className="absolute inset-0 rounded-full bg-accent-400/30 animate-ping pointer-events-none" />
      )}

      <motion.button
        onClick={onClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative bg-primary-600 hover:bg-primary-700 text-white rounded-2xl shadow-lg shadow-primary-600/40 flex items-center justify-center transition-colors focus:outline-none focus:ring-4 focus:ring-primary-400/50"
        style={{ width: '56px', height: '56px' }}
        aria-label={isOpen ? 'Close chat' : 'Open chat assistant'}
        aria-expanded={isOpen}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X size={20} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <MessageCircle size={22} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Notification badge */}
      {!isOpen && hasNotification && (
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-accent-500 text-primary-700 rounded-full text-xs font-bold flex items-center justify-center pointer-events-none">
          1
        </div>
      )}
    </div>
  )
}
