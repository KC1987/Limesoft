import type { Metadata } from 'next'
import { ServicesHero } from '@/components/sections/services-hero'
import { ServicesOfferings } from '@/components/sections/services-offerings'
import { ServicesProcess } from '@/components/sections/services-process'
import { ServicesCTA } from '@/components/sections/services-cta'

export const metadata: Metadata = {
  title: 'Our Services | Limesoft - Web Development & Digital Solutions',
  description: 'Explore our comprehensive web development services: custom websites, mobile apps, e-commerce platforms, and digital consulting. Professional solutions tailored to your business needs.',
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <ServicesHero />
      <ServicesOfferings />
      <ServicesProcess />
      <ServicesCTA />
    </main>
  )
}