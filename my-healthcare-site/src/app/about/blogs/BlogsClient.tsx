'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Clock, Calendar } from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'
import { BLOG_POSTS, getFeaturedBlog } from '@/data/blogs'
import PageHero from '@/components/PageHero'

export default function BlogsClient() {
  const featured = getFeaturedBlog()
  const rest = BLOG_POSTS.filter((b) => !b.featured)

  return (
    <div className="pt-16">
      {/* Hero */}
      <PageHero
        badge="INSIGHTS"
        heading="Health & Wellness Blog"
        description="Expert health tips, recovery guides, and wellness insights from our licensed physical therapists."
      />

      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Featured post */}
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <p className="text-xs uppercase font-semibold text-accent-700 tracking-widest mb-4">Featured Article</p>
              <div className="grid lg:grid-cols-2 gap-8 bg-primary-50 rounded-3xl overflow-hidden border border-primary-100">
                {/* Image placeholder */}
                <div className="h-64 lg:h-auto bg-primary-600 flex items-center justify-center relative overflow-hidden min-h-[240px]">
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                  />
                  <span className="text-white/30 text-6xl font-bold select-none">
                    {featured.category.split(' ')[0].toUpperCase()}
                  </span>
                </div>
                {/* Content */}
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <span className="inline-block text-xs uppercase font-semibold text-accent-700 tracking-widest mb-3">
                    {featured.category}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-primary-600 mb-4">
                    {featured.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-6">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={13} />
                      {featured.date}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={13} />
                      {featured.readTime}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-sm">
                      {featured.author.split(' ')[1]?.[0] || 'D'}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{featured.author}</p>
                      <p className="text-xs text-gray-500">{featured.authorTitle}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Blog grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 flex flex-col"
              >
                {/* Image placeholder */}
                <div className="h-48 bg-primary-600 relative overflow-hidden flex items-center justify-center">
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                  />
                  <span className="text-white/25 text-4xl font-bold select-none z-10">
                    {post.category.split(' ')[0].toUpperCase()}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs uppercase font-semibold text-accent-700 tracking-widest mb-2">
                    {post.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 flex-1">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={11} />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={11} />
                      {post.readTime}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                    <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-xs">
                      {post.author.split(' ')[1]?.[0] || 'D'}
                    </div>
                    <p className="text-xs font-medium text-gray-700">{post.author}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Coming soon note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center"
          >
            <p className="text-amber-800 font-medium mb-1">✍️ More articles coming soon</p>
            <p className="text-amber-700 text-sm">
              We publish new health tips and recovery guides regularly. Check back often or subscribe
              to our newsletter in the footer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Have a question for our therapists?</h2>
          <p className="text-white/80 text-lg mb-8">
            Book a free consultation — no obligation, no referral needed.
          </p>
          <BookNowButton variant="white" size="lg" text="Book Free Consultation" />
        </div>
      </section>
    </div>
  )
}
