import type { Metadata } from 'next'
import { AboutHero } from '@/components/sections/about-hero'
import { AboutMission } from '@/components/sections/about-mission'
import { AboutCTA } from '@/components/sections/about-cta'

export const metadata: Metadata = {
  title: 'About Us | Limesoft - Digital Craftspeople',
  description: 'Learn about Limesoft. We\'re passionate digital craftspeople who build exceptional web experiences for forward-thinking businesses worldwide.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <AboutHero />
      <AboutMission />
      <AboutCTA />
    </main>
  )
}