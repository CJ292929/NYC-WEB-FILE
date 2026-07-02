'use client'

import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import type { NavDropdownConfig } from '@/data/navigation'

interface Props {
  isOpen: boolean
  config: NavDropdownConfig
}

function isExternalHref(href: string) {
  return href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')
}

export default function NavDropdown({ isOpen, config }: Props) {
  const { title, items, columns = 1, featured } = config

  const gridClass =
    columns === 2
      ? 'grid grid-cols-2 min-w-[460px]'
      : columns === 3
      ? 'grid grid-cols-3 min-w-[660px]'
      : 'flex flex-col'

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden min-w-[280px] z-50"
        >
          {/* Featured banner */}
          {featured && (
            <div className="relative bg-primary-500 text-white p-5 overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-sm font-bold mb-1">{featured.title}</h3>
                <p className="text-white/75 text-xs mb-3 leading-relaxed">{featured.description}</p>
                <Link
                  href={featured.href}
                  className="inline-flex items-center gap-1 text-[#E5B53F] font-semibold text-xs hover:gap-2 transition-all"
                >
                  Explore →
                </Link>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full pointer-events-none" />
              <div className="absolute -bottom-6 right-8 w-16 h-16 bg-white/5 rounded-full pointer-events-none" />
            </div>
          )}

          {/* Section title */}
          {title && (
            <div className="px-5 pt-4 pb-1">
              <p className="text-[10px] font-bold text-[#E5B53F] uppercase tracking-widest">{title}</p>
            </div>
          )}

          {/* Items grid */}
          <div className={`p-3 ${gridClass} gap-1`}>
            {items.map((item, i) => {
              const Icon = item.icon
              const itemClass =
                'group flex items-start gap-3 p-3 rounded-xl hover:bg-[#FAF7F2] transition-all duration-200 cursor-pointer'
              const inner = (
                <>
                  <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-gray-100 group-hover:bg-primary-500 flex items-center justify-center transition-colors duration-300">
                    <Icon size={16} className="text-primary-500 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-primary-500 text-sm leading-tight group-hover:text-[#E5B53F] transition-colors">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{item.description}</p>
                  </div>
                </>
              )

              if (isExternalHref(item.href)) {
                return (
                  <a key={i} href={item.href} className={itemClass}>
                    {inner}
                  </a>
                )
              }
              return (
                <Link key={i} href={item.href} className={itemClass}>
                  {inner}
                </Link>
              )
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
