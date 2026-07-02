'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import type { MegaMenuConfig } from '@/data/megaMenus'

interface Props {
  config: MegaMenuConfig
  onClose: () => void
}

function isExternal(href: string) {
  return href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')
}

export default function MegaMenu({ config, onClose }: Props) {
  const { categories } = config
  const single = categories.length === 1

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="absolute top-full left-0 right-0 z-50 bg-white border-t border-gray-100"
      style={{ borderRadius: '0 0 20px 20px', boxShadow: '0 20px 60px rgba(15,23,42,.12)' }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '40px 40px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: single
              ? 'minmax(200px, 280px)'
              : 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '32px',
          }}
        >
          {categories.map((cat, idx) => {
            const Icon = cat.icon
            return (
              <div key={idx}>
                {/* Column heading */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '18px',
                  }}
                >
                  <Icon size={13} className="text-accent-700" aria-hidden />
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.09em',
                      textTransform: 'uppercase',
                      color: 'var(--color-accent-700, #B45309)',
                    }}
                    className="text-accent-700"
                  >
                    {cat.title}
                  </span>
                </div>

                {/* Items */}
                <ul
                  style={{
                    listStyle: 'none',
                    margin: 0,
                    padding: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  {cat.items.map((item, i) => {
                    const ext = isExternal(item.href)
                    const cls =
                      'flex items-center gap-2.5 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors duration-150 group'
                    const inner = (
                      <>
                        <span
                          aria-hidden
                          className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-primary-400 flex-shrink-0 transition-colors"
                        />
                        {item.title}
                      </>
                    )
                    return (
                      <li key={i}>
                        {ext ? (
                          <a href={item.href} onClick={onClose} className={cls}>
                            {inner}
                          </a>
                        ) : (
                          <Link href={item.href} onClick={onClose} className={cls}>
                            {inner}
                          </Link>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}
