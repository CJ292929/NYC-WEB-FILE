'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronDown, ArrowRight, Grid3x3 } from 'lucide-react'
import BookNowButton from './BookNowButton'

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion && videoRef.current) {
      videoRef.current.pause()
    }
  }, [])

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative w-full h-[calc(100vh-4rem)] min-h-[520px] overflow-hidden bg-primary-900 mt-16"
      aria-label="Hero section"
    >
      {/* Video background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        aria-hidden="true"
      >
        <source src="/videos/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Gradient — darker at bottom so buttons read clearly */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-900/20 via-transparent to-primary-900/80 z-10" />

      {/* CTAs — true bottom center using left-0 right-0 + justify-center */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
        className="absolute bottom-16 md:bottom-20 left-0 right-0 z-20 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 px-4 w-full"
      >
        {/* Book Appointment — primary with gold glow on hover */}
        <div className="group relative">
          {/* Gold glow behind button */}
          <div
            className="absolute inset-0 rounded-xl bg-accent-500 opacity-0 group-hover:opacity-40 blur-xl transition-all duration-500 -z-10"
            aria-hidden="true"
          />
          <BookNowButton
            variant="primary"
            size="lg"
            text="Book Appointment"
            className="!px-10 !py-5 !text-lg !font-bold !rounded-xl !min-w-[240px] !shadow-2xl hover:scale-105 hover:-translate-y-1 active:scale-95"
          />
        </div>

        {/* View All Services — outlined, fills white on hover */}
        <motion.div
          whileHover={{ scale: 1.05, y: -4 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <Link
            href="/services"
            aria-label="View all services"
            className="group bg-white/10 backdrop-blur-md border-2 border-white text-white hover:bg-white hover:text-primary-700 px-10 py-5 rounded-xl font-bold text-lg transition-colors duration-300 flex items-center justify-center gap-3 min-w-[240px] shadow-2xl"
          >
            <Grid3x3
              size={22}
              className="transition-transform duration-300 group-hover:rotate-90"
              aria-hidden="true"
            />
            View All Services
            <ArrowRight
              size={22}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={scrollToAbout}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 text-white/60 hover:text-white hover:scale-110 transition-all animate-bounce focus:outline-none"
        aria-label="Scroll to About section"
      >
        <ChevronDown size={32} />
      </motion.button>
    </section>
  )
}
