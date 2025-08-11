import type { Metadata } from 'next'
import { ContactHero } from '@/components/sections/contact-hero'
import { ContactForm } from '@/components/sections/contact-form'
import { ContactInfo } from '@/components/sections/contact-info'
import { ContactCTA } from '@/components/sections/contact-cta'

export const metadata: Metadata = {
  title: 'Contact Us | Limesoft - Start Your Project Today',
  description: 'Ready to bring your ideas to life? Contact Limesoft for web development, mobile apps, and digital solutions. Get a free consultation and project quote.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <ContactHero />
      <ContactForm />
      <ContactInfo />
      <ContactCTA />
    </main>
  )
}