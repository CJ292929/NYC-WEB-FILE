'use client'

import { useEffect } from 'react'
import { trackContact } from '@/lib/metaPixel'

// Attaches a single document-level listener that fires trackContact()
// whenever any tel: anchor is clicked — covers all phone links site-wide
// without modifying individual files.
export default function MetaPixelEvents() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a[href^="tel:"]')
      if (anchor) trackContact()
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return null
}
