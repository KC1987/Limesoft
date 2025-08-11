import type { Metadata } from 'next'
import { TermsHero } from '@/components/sections/terms-hero'
import { TermsContent } from '@/components/sections/terms-content'

export const metadata: Metadata = {
  title: 'Terms of Service | Limesoft - Service Agreement',
  description: 'Review Limesoft\'s terms of service and user agreement. Understand our service terms, user responsibilities, and legal agreements for web development services.',
}

export default function TermsPage() {
  return (
    <main className="min-h-screen">
      <TermsHero />
      <TermsContent />
    </main>
  )
}