import type { Metadata } from 'next'
import BlogsClient from './BlogsClient'

export const metadata: Metadata = {
  title: 'Health & Wellness Blog | NYC Home Rehab Physical Therapy',
  description:
    'Expert health tips, recovery guides, and wellness insights from the licensed physical therapists at NYC Home Rehab.',
}

export default function BlogsPage() {
  return <BlogsClient />
}
