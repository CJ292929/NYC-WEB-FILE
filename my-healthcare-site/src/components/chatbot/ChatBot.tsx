'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { ChatMessage, QuickAction } from '@/types/chat'
import { getInitialActions, generateSessionId } from '@/lib/chatLogic'
import ChatButton from './ChatButton'
import ChatWindow from './ChatWindow'
import BookingPrompt from './BookingPrompt'

type LeadStep = 'idle' | 'offered' | 'asked_name' | 'asked_phone' | 'done'

const BOOK_ACTION: QuickAction = {
  id: 'always-book',
  label: '📅 Book an Appointment Now',
  action: 'book',
}

function uid() {
  return Math.random().toString(36).slice(2, 11)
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
  const [conversationStarted, setConversationStarted] = useState(false)
  const initialized = useRef(false)
  const online = isBusinessHours()

  const addMessage = useCallback((msg: ChatMessage) => {
    setMessages(prev => [...prev, msg])
  }, [])

  // Every bot response always ends with a booking button
  const respond = useCallback(
    (content: string, extraActions?: QuickAction[], delay = 900) => {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        const otherActions = (extraActions ?? []).filter(a => a.action !== 'book')
        const actions = [...otherActions, BOOK_ACTION]
        setMessages(prev => [...prev, botMsg(content, actions)])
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
    setIsOpen(prev => {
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

  // Lead capture step handler
  const handleLeadFlow = useCallback(
    (text: string): boolean => {
      if (leadStep === 'offered') {
        const yes = /yes|sure|ok|okay|please|yep|yeah/i.test(text)
        if (yes) {
          setLeadStep('asked_name')
          respond("Great! What's your name?")
        } else {
          setLeadStep('done')
          respond('No problem! Feel free to ask any other questions or book online anytime.')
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
          `Perfect! Someone from our team will call you at ${text} within 2 business hours. Is there anything else I can help you with?`
        )
        saveToAPI({ userName: leadName, userPhone: text, status: 'active' })
        return true
      }

      return false
    },
    [leadStep, leadName, respond, saveToAPI]
  )

  // Fetch AI response from the knowledge base API
  const fetchKnowledgeResponse = useCallback(
    async (text: string) => {
      setIsTyping(true)

      // Build history from last 10 messages for context
      const history = messages.slice(-10).map(m => ({
        role: (m.type === 'user' ? 'user' : 'bot') as 'user' | 'bot',
        content: m.content,
      }))

      try {
        const res = await fetch('/api/chat/message', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, history }),
        })

        const data = await res.json()
        setIsTyping(false)

        const otherActions = ((data.actions ?? []) as QuickAction[]).filter(
          a => a.action !== 'book'
        )
        setMessages(prev => [
          ...prev,
          botMsg(data.content, [...otherActions, BOOK_ACTION]),
        ])
      } catch {
        setIsTyping(false)
        respond(
          "I'm having trouble connecting right now. Please call us at 347-997-0221 or try again in a moment.",
          [{ id: 'err-call', label: '📞 Call 347-997-0221', action: 'call' }]
        )
      }
    },
    [messages, respond]
  )

  const handleSendMessage = useCallback(
    (text: string) => {
      addMessage(userMsg(text))
      setConversationStarted(true)
      const newCount = messageCount + 1
      setMessageCount(newCount)

      // Lead capture flow takes priority
      if (leadStep !== 'idle' && leadStep !== 'done') {
        handleLeadFlow(text)
        return
      }

      // Greetings — handle locally
      if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/i.test(text)) {
        respond(
          "Hi there! 👋 I'm here to help with questions about NYC Home Rehab Physical Therapy. What would you like to know?"
        )
        return
      }

      // Farewells
      if (/^(bye|goodbye|thanks|thank you|that's all|thats all|done)\b/i.test(text)) {
        respond(
          "Thanks for chatting with us! 😊 Feel free to come back anytime — we're always here to help."
        )
        return
      }

      // All questions → knowledge base API
      fetchKnowledgeResponse(text)
      saveToAPI({ questionAsked: text, messageCount: newCount })

      // Offer callback after 3 questions
      if (newCount >= 3 && leadStep === 'idle') {
        setTimeout(() => {
          setLeadStep('offered')
          setMessages(prev => [
            ...prev,
            botMsg(
              'By the way, would you like someone from our team to call you back personally?',
              [
                { id: 'lc-yes', label: '👍 Yes, please call me!', action: 'callback' },
                { id: 'lc-no', label: 'No thanks', action: 'faq', value: '__lead_no' },
                BOOK_ACTION,
              ]
            ),
          ])
        }, 3500)
      }
    },
    [messageCount, leadStep, handleLeadFlow, respond, addMessage, saveToAPI, fetchKnowledgeResponse]
  )

  const handleAction = useCallback(
    (action: QuickAction) => {
      // "Ask a Question" — show input and focus it
      if (action.action === 'ask') {
        setConversationStarted(true)
        return
      }

      // Lead capture shortcuts
      if (action.value === '__lead_no') {
        addMessage(userMsg('No thanks'))
        setLeadStep('done')
        respond('No problem! Feel free to ask any questions or book online anytime.')
        return
      }

      switch (action.action) {
        case 'callback':
          addMessage(userMsg('Yes, please call me!'))
          setLeadStep('asked_name')
          setConversationStarted(true)
          respond("Great! What's your name?")
          break

        case 'faq':
          // No longer used for navigation — kept for backward compat
          break

        case 'category':
          addMessage(userMsg(`Tell me about ${action.value ?? 'your services'}`))
          setConversationStarted(true)
          fetchKnowledgeResponse(`Tell me about ${action.value ?? 'your services'}`)
          break

        case 'call':
          window.location.href = 'tel:+13479970221'
          break

        case 'contact':
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
          setIsOpen(false)
          break

        case 'book':
          setShowBookingPrompt(true)
          saveToAPI({ ledToBooking: true, status: 'converted', messageCount })
          break
      }
    },
    [messageCount, respond, addMessage, saveToAPI, fetchKnowledgeResponse]
  )

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end gap-3">
      {showBookingPrompt && (
        <BookingPrompt
          onCallbackRequest={() => {
            setShowBookingPrompt(false)
            setLeadStep('asked_name')
            setConversationStarted(true)
            addMessage(botMsg("Sure! What's your name?"))
          }}
        />
      )}

      <ChatWindow
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        messages={messages}
        isTyping={isTyping}
        onSendMessage={handleSendMessage}
        onAction={handleAction}
        isOnline={online}
        conversationStarted={conversationStarted}
      />

      <ChatButton
        isOpen={isOpen}
        onClick={handleToggle}
        hasNotification={hasNotification}
      />
    </div>
  )
}
