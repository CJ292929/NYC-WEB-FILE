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

const HUMAN_RESPONSE =
  "One of our team members will be happy to assist you.\n\n📞 Call us: 347-997-0221\n\nOur office will help you schedule an appointment, verify your insurance, and answer any additional questions."

const HUMAN_CALL_ACTION: QuickAction = {
  id: 'human-call',
  label: '📞 Call 347-997-0221',
  action: 'call',
}

const FAQ_ACTIONS: QuickAction[] = [
  { id: 'faq-services',    label: 'What services do you offer?',             action: 'category', value: 'What services do you offer?' },
  { id: 'faq-insurance',   label: 'What insurance do you accept?',           action: 'category', value: 'What insurance do you accept?' },
  { id: 'faq-home',        label: 'Do you provide home visits?',             action: 'category', value: 'Do you provide home visits?' },
  { id: 'faq-boroughs',    label: 'Which NYC boroughs do you serve?',        action: 'category', value: 'Which NYC boroughs do you serve?' },
  { id: 'faq-how-book',    label: 'How do I book an appointment?',           action: 'category', value: 'How do I book an appointment?' },
  { id: 'faq-conditions',  label: 'What conditions do you treat?',           action: 'category', value: 'What conditions do you treat?' },
  { id: 'faq-medicare',    label: 'Do you accept Medicare?',                 action: 'category', value: 'Do you accept Medicare?' },
  { id: 'faq-medicaid',    label: 'Do you accept Medicaid?',                 action: 'category', value: 'Do you accept Medicaid?' },
  { id: 'faq-cost',        label: 'How much does therapy cost?',             action: 'category', value: 'How much does therapy cost?' },
  { id: 'faq-first-visit', label: 'What should I expect on my first visit?', action: 'category', value: 'What should I expect on my first visit?' },
  { id: 'faq-start',       label: 'How soon can I start therapy?',           action: 'category', value: 'How soon can I start therapy?' },
  { id: 'faq-human',       label: 'Can I speak with someone?',               action: 'human' },
]

const SEPARATOR_ACTION: QuickAction = {
  id: 'sep-questions',
  label: 'Or choose another question:',
  action: 'label',
}

// Actions appended after every FAQ answer: [Book] → separator label → [12 FAQ buttons]
const POST_ANSWER_ACTIONS: QuickAction[] = [BOOK_ACTION, SEPARATOR_ACTION, ...FAQ_ACTIONS]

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

  // Adds a bot message. Clears actions from all previous bot messages so only
  // the newest message shows buttons. appendBook=false for the initial FAQ list.
  const respond = useCallback(
    (content: string, extraActions?: QuickAction[], delay = 900, appendBook = true) => {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        const otherActions = (extraActions ?? []).filter(a => a.action !== 'book')
        const actions = appendBook ? [BOOK_ACTION, ...otherActions] : otherActions
        setMessages(prev => {
          const cleared = prev.map(m => m.type === 'bot' ? { ...m, actions: [] } : m)
          return [...cleared, botMsg(content, actions)]
        })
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

        // Clear previous bot-message actions; new message gets Book + separator + FAQ list
        setMessages(prev => {
          const cleared = prev.map(m => m.type === 'bot' ? { ...m, actions: [] } : m)
          return [...cleared, botMsg(data.content, POST_ANSWER_ACTIONS)]
        })
      } catch {
        setIsTyping(false)
        respond(
          "I'm having trouble connecting right now. Please call us at 347-997-0221 or try again in a moment.",
          [SEPARATOR_ACTION, ...FAQ_ACTIONS]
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

      // Human assistance request — skip knowledge base
      if (/\b(human|representative|agent|real person|customer service|call|phone|someone|therapist)\b/i.test(text)) {
        respond(HUMAN_RESPONSE, [SEPARATOR_ACTION, ...FAQ_ACTIONS])
        return
      }

      // All other questions → knowledge base API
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
      // "Ask a Question" — show the 12 FAQ buttons (no Book Action in this message)
      if (action.action === 'ask') {
        setConversationStarted(true)
        respond(
          'Here are some common questions. Select one or type your own:',
          FAQ_ACTIONS,
          400,
          false
        )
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

        case 'human':
          addMessage(userMsg('Can I speak with someone?'))
          setConversationStarted(true)
          respond(HUMAN_RESPONSE, [SEPARATOR_ACTION, ...FAQ_ACTIONS])
          break

        case 'category': {
          const query = action.value ?? 'your services'
          addMessage(userMsg(query))
          setConversationStarted(true)
          fetchKnowledgeResponse(query)
          break
        }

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
