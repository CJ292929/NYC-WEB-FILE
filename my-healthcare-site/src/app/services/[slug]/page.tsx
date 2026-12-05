import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import ServicePageClient from './ServicePageClient'
import { SERVICES, getServiceBySlug } from '@/data/services'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServiceBySlug(params.slug)
  if (!service) return {}
  return {
    title: service.metaTitle ?? `${service.name} | NYC Home Rehab Physical Therapy`,
    description: service.metaDescription ?? service.shortDescription,
  }
}

export default function ServicePage({ params }: Props) {
  const service = getServiceBySlug(params.slug)
  if (!service) notFound()
  return <ServicePageClient service={service} />
}
