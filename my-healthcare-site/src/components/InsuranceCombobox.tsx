'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, Check } from 'lucide-react'
import { INSURANCE_PROVIDERS } from '@/types/booking'

interface InsuranceComboboxProps {
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  hasError: boolean
  inputClassName: string
  disabled?: boolean
}

export function InsuranceCombobox({
  value,
  onChange,
  onBlur,
  hasError,
  inputClassName,
  disabled = false,
}: InsuranceComboboxProps) {
  const [query,       setQuery]       = useState('')
  const [isOpen,      setIsOpen]      = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [pos,         setPos]         = useState({ top: 0, left: 0, width: 0 })

  const inputRef = useRef<HTMLInputElement>(null)
  const listRef  = useRef<HTMLUListElement>(null)

  const filtered = (INSURANCE_PROVIDERS as readonly string[]).filter((p) =>
    query === '' || p.toLowerCase().includes(query.toLowerCase())
  )

  const updatePos = useCallback(() => {
    if (inputRef.current) {
      const r = inputRef.current.getBoundingClientRect()
      setPos({ top: r.bottom + 4, left: r.left, width: r.width })
    }
  }, [])

  const openDropdown = useCallback(() => {
    if (disabled) return
    updatePos()
    setIsOpen(true)
  }, [disabled, updatePos])

  const close = useCallback(() => {
    setIsOpen(false)
    setQuery('')
    setActiveIndex(-1)
    onBlur?.()
  }, [onBlur])

  const handleSelect = useCallback(
    (provider: string) => {
      onChange(provider)
      setQuery('')
      setIsOpen(false)
      setActiveIndex(-1)
      onBlur?.()
    },
    [onChange, onBlur]
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        if (!isOpen) openDropdown()
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1))
        break
      case 'ArrowUp':
        e.preventDefault()
        setActiveIndex((i) => Math.max(i - 1, 0))
        break
      case 'Enter':
        e.preventDefault()
        if (activeIndex >= 0 && filtered[activeIndex]) handleSelect(filtered[activeIndex])
        break
      case 'Escape':
        close()
        break
      case 'Tab':
        close()
        break
    }
  }

  // Scroll keyboard-active item into view
  useEffect(() => {
    if (activeIndex >= 0 && listRef.current) {
      const el = listRef.current.children[activeIndex] as HTMLElement
      el?.scrollIntoView({ block: 'nearest' })
    }
  }, [activeIndex])

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return
    const handler = (e: MouseEvent) => {
      const t = e.target as Node
      if (!inputRef.current?.contains(t) && !listRef.current?.contains(t)) close()
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [isOpen, close])

  // Reposition on scroll / resize while open
  useEffect(() => {
    if (!isOpen) return
    window.addEventListener('scroll', updatePos, true)
    window.addEventListener('resize', updatePos)
    return () => {
      window.removeEventListener('scroll', updatePos, true)
      window.removeEventListener('resize', updatePos)
    }
  }, [isOpen, updatePos])

  return (
    <div className="relative">
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-expanded={isOpen}
        aria-autocomplete="list"
        aria-haspopup="listbox"
        aria-activedescendant={activeIndex >= 0 ? `ins-opt-${activeIndex}` : undefined}
        value={isOpen ? query : value}
        placeholder="Search or select insurance..."
        onChange={(e) => {
          setQuery(e.target.value)
          openDropdown()
          setActiveIndex(-1)
        }}
        onFocus={openDropdown}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        autoComplete="off"
        aria-required="true"
        aria-invalid={hasError}
        className={`${inputClassName} pr-10`}
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </div>

      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <ul
            ref={listRef}
            role="listbox"
            aria-label="Insurance providers"
            style={{ position: 'fixed', top: pos.top, left: pos.left, width: pos.width, zIndex: 9999 }}
            className="bg-white border border-gray-200 rounded-xl shadow-xl overflow-y-auto max-h-72 py-1"
          >
            {filtered.length === 0 ? (
              <li className="px-4 py-3 text-sm text-gray-500 select-none">
                No providers match &ldquo;{query}&rdquo;
              </li>
            ) : (
              filtered.map((provider, i) => (
                <li
                  key={provider}
                  id={`ins-opt-${i}`}
                  role="option"
                  aria-selected={value === provider}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    handleSelect(provider)
                  }}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={[
                    'px-4 py-2.5 text-sm cursor-pointer flex items-center justify-between gap-2 transition-colors',
                    i === activeIndex
                      ? 'bg-accent-50 text-primary-700'
                      : value === provider
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-50',
                  ].join(' ')}
                >
                  <span className="truncate">{provider}</span>
                  {value === provider && (
                    <Check size={14} className="text-primary-600 flex-shrink-0" />
                  )}
                </li>
              ))
            )}
          </ul>,
          document.body
        )}
    </div>
  )
}
