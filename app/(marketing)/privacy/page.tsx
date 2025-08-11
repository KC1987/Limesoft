import type { Metadata } from 'next'
import { PrivacyHero } from '@/components/sections/privacy-hero'
import { PrivacyContent } from '@/components/sections/privacy-content'

export const metadata: Metadata = {
  title: 'Privacy Policy | Limesoft - Your Data Protection',
  description: 'Learn how Limesoft protects your privacy and handles your personal data. Our comprehensive privacy policy covers data collection, usage, and your rights.',
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <PrivacyHero />
      <PrivacyContent />
    </main>
  )
}