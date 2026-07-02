'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { ChatMessage, QuickAction } from '@/types/chat'
import { FAQS } from '@/data/faqs'
import {
  matchFAQ,
  detectIntent,
  getGreeting,
  getInitialActions,
  getNoMatchResponse,
  getBookingResponse,
  getFarewellResponse,
  generateSessionId,
  getFAQById,
  getActionsForFAQ,
  getCommonFAQActions,
  getCategoryFAQActions,
} from '@/lib/chatLogic'
import ChatButton from './ChatButton'
import ChatWindow from './ChatWindow'
import BookingPrompt from './BookingPrompt'

type LeadStep = 'idle' | 'offered' | 'asked_name' | 'asked_phone' | 'done'

function uid() {
  return Math.random().toString(36).substr(2, 9)
}

function botMsg(content: string, actions?: QuickAction[]): ChatMessage {
  return { id: uid(), type: 'bot', content, timestamp: new Date(), actions }
}

function userMsg(content: string): ChatMessage {
  return { id: uid(), type: 'user', content, timestamp: new Date() }
}

function isBusinessHours(): boolean {
  const hour = new Date().getHours()
  const day = new Date().getDay()
  return day >= 0 && day <= 6 && hour >= 7 && hour < 20
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [sessionId, setSessionId] = useState('')
  const [messageCount, setMessageCount] = useState(0)
  const [hasNotification, setHasNotification] = useState(true)
  const [leadStep, setLeadStep] = useState<LeadStep>('idle')
  const [leadName, setLeadName] = useState('')
  const [showBookingPrompt, setShowBookingPrompt] = useState(false)
  const initialized = useRef(false)
  const online = isBusinessHours()

  const addMessage = useCallback((msg: ChatMessage) => {
    setMessages((prev) => [...prev, msg])
  }, [])

  const respond = useCallback(
    (content: string, actions?: QuickAction[], delay = 850) => {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages((prev) => [...prev, botMsg(content, actions)])
      }, delay)
    },
    []
  )

  const saveToAPI = useCallback(
    (data: Record<string, unknown>) => {
      if (!sessionId) return
      fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, ...data }),
      }).catch(console.error)
    },
    [sessionId]
  )

  const initChat = useCallback(() => {
    if (initialized.current) return
    initialized.current = true

    const id = generateSessionId()
    setSessionId(id)

    const greeting = online
      ? "Hi there! 👋 I'm here to help answer your questions about NYC Home Rehab Physical Therapy. How can I help you today?"
      : "Hi there! 👋 Our team is currently offline, but I can answer your questions right now. What can I help you with?"

    setMessages([botMsg(greeting, getInitialActions())])

    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: id, status: 'active', messageCount: 0 }),
    }).catch(console.error)
  }, [online])

  const handleToggle = useCallback(() => {
    setIsOpen((prev) => {
      if (!prev) {
        initChat()
        setHasNotification(false)
      }
      return !prev
    })
  }, [initChat])

  // Auto-open after 30 seconds (once per session)
  useEffect(() => {
    const seen = sessionStorage.getItem('nyc_chat_opened')
    if (seen) return
    const timer = setTimeout(() => {
      sessionStorage.setItem('nyc_chat_opened', '1')
      setIsOpen(true)
      setHasNotification(false)
      initChat()
    }, 30000)
    return () => clearTimeout(timer)
  }, [initChat])

  // Exit intent
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (e.clientY >= 0) return
      if (isOpen) return
      if (sessionStorage.getItem('nyc_exit_intent')) return
      sessionStorage.setItem('nyc_exit_intent', '1')
      setIsOpen(true)
      setHasNotification(false)
      initChat()
    }
    document.addEventListener('mouseleave', handler)
    return () => document.removeEventListener('mouseleave', handler)
  }, [isOpen, initChat])

  const handleLeadFlow = useCallback(
    (text: string): boolean => {
      if (leadStep === 'offered') {
        const yes = /yes|sure|ok|okay|please|yep|yeah/i.test(text)
        if (yes) {
          setLeadStep('asked_name')
          respond("Great! What's your name?")
        } else {
          setLeadStep('done')
          respond('No problem! Is there anything else I can help with?', [
            { id: 'lf-book', label: '📅 Book Appointment', action: 'book' },
            { id: 'lf-q', label: '💬 More Questions', action: 'category', value: 'questions' },
          ])
        }
        return true
      }

      if (leadStep === 'asked_name') {
        setLeadName(text)
        setLeadStep('asked_phone')
        respond(`Nice to meet you, ${text}! What's the best phone number to reach you?`)
        return true
      }

      if (leadStep === 'asked_phone') {
        setLeadStep('done')
        respond(
          `Perfect! Someone from our team will call you at ${text} within 2 hours during business hours. Is there anything else I can help with?`,
          [
            { id: 'lf-book2', label: '📅 Book Online Instead', action: 'book' },
            { id: 'lf-q2', label: '💬 More Questions', action: 'category', value: 'questions' },
          ]
        )
        saveToAPI({ userName: leadName, userPhone: text, status: 'active' })
        return true
      }

      return false
    },
    [leadStep, leadName, respond, saveToAPI]
  )

  const handleSendMessage = useCallback(
    (text: string) => {
      addMessage(userMsg(text))
      const newCount = messageCount + 1
      setMessageCount(newCount)

      // Lead capture flow takes priority
      if (leadStep !== 'idle' && leadStep !== 'done') {
        handleLeadFlow(text)
        return
      }

      const intent = detectIntent(text)

      if (intent === 'greeting') {
        respond(getGreeting(), getInitialActions())
        return
      }
      if (intent === 'farewell') {
        respond(getFarewellResponse())
        return
      }
      if (intent === 'booking') {
        const r = getBookingResponse()
        respond(r.content, r.actions)
        return
      }
      if (intent === 'contact') {
        respond(
          "You can reach us at 347-997-0221 or email info@nychomerehab.com. We're available 7 days a week!",
          [
            { id: 'ct-call', label: '📞 Call Now', action: 'call' },
            { id: 'ct-book', label: '📅 Book Appointment', action: 'book' },
          ]
        )
        return
      }

      const matches = matchFAQ(text)
      if (matches.length > 0 && matches[0].score >= 2) {
        const best = matches[0].faq
        respond(best.answer, getActionsForFAQ(best))
        saveToAPI({ questionAsked: text, faqMatched: best.id, intent, messageCount: newCount })

        // Offer lead capture after 3 questions
        if (newCount >= 3 && leadStep === 'idle') {
          setTimeout(() => {
            setLeadStep('offered')
            setMessages((prev) => [
              ...prev,
              botMsg(
                'By the way, would you like someone from our team to call you back personally?',
                [
                  { id: 'lc-yes', label: '👍 Yes, please call me!', action: 'callback' },
                  { id: 'lc-no', label: 'No thanks', action: 'faq', value: '__lead_no' },
                ]
              ),
            ])
          }, 1600)
        }
      } else {
        const r = getNoMatchResponse()
        respond(r.content, r.actions)
        saveToAPI({ questionAsked: text, intent, messageCount: newCount })
      }
    },
    [messageCount, leadStep, handleLeadFlow, respond, addMessage, saveToAPI]
  )

  const handleAction = useCallback(
    (action: QuickAction) => {
      // Lead capture shortcuts
      if (action.value === '__lead_no') {
        addMessage(userMsg('No thanks'))
        setLeadStep('done')
        respond('No problem! Is there anything else I can help with?')
        return
      }

      switch (action.action) {
        case 'callback':
          addMessage(userMsg('Yes, please call me!'))
          setLeadStep('asked_name')
          respond("Great! What's your name?")
          break

        case 'faq': {
          if (!action.value) break
          const faq = getFAQById(action.value)
          if (faq) {
            addMessage(userMsg(faq.question))
            const newCount = messageCount + 1
            setMessageCount(newCount)
            respond(faq.answer, getActionsForFAQ(faq))
            saveToAPI({ questionAsked: faq.question, faqMatched: faq.id, messageCount: newCount })

            if (newCount >= 3 && leadStep === 'idle') {
              setTimeout(() => {
                setLeadStep('offered')
                setMessages((prev) => [
                  ...prev,
                  botMsg(
                    'Would you like someone from our team to call you back personally?',
                    [
                      { id: 'lc2-yes', label: '👍 Yes, call me!', action: 'callback' },
                      { id: 'lc2-no', label: 'No thanks', action: 'faq', value: '__lead_no' },
                    ]
                  ),
                ])
              }, 1600)
            }
          }
          break
        }

        case 'category':
          if (action.value === 'questions') {
            addMessage(userMsg('Show me common questions'))
            respond('Here are some common questions — tap one to get the answer:', getCommonFAQActions())
          } else if (action.value) {
            addMessage(userMsg(`Questions about ${action.value}`))
            const catActions = getCategoryFAQActions(action.value)
            respond(
              catActions.length > 0 ? 'Here are questions on that topic:' : "I don't have specific info on that — try browsing our FAQ.",
              catActions.length > 0 ? catActions : getInitialActions()
            )
          }
          break

        case 'call':
          window.location.href = 'tel:+13479970221'
          break

        case 'contact':
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
          setIsOpen(false)
          break

        case 'book':
          // BookNowButton in QuickActions handles the modal directly.
          // This branch handles programmatic book triggers (e.g. from category actions).
          setShowBookingPrompt(true)
          saveToAPI({ ledToBooking: true, status: 'converted', messageCount })
          break
      }
    },
    [messageCount, leadStep, respond, addMessage, saveToAPI]
  )

  return (
    // Single fixed container — window sits above button, nothing overlaps navbar
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end gap-3">

      {/* Booking prompt (floats above chat window when triggered) */}
      {showBookingPrompt && (
        <BookingPrompt
          onCallbackRequest={() => {
            setShowBookingPrompt(false)
            setLeadStep('asked_name')
            addMessage(botMsg("Sure! What's your name?"))
          }}
        />
      )}

      {/* Chat window — no longer self-positioned */}
      <ChatWindow
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        messages={messages}
        isTyping={isTyping}
        onSendMessage={handleSendMessage}
        onAction={handleAction}
        isOnline={online}
      />

      {/* Trigger button — always at bottom */}
      <ChatButton
        isOpen={isOpen}
        onClick={handleToggle}
        hasNotification={hasNotification}
      />
    </div>
  )
}
