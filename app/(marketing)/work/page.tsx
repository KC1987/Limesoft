import { Metadata } from "next"
import { WorkHero } from "@/components/sections/work-hero"
import { PortfolioGrid } from "@/components/sections/portfolio-grid"
import { PortfolioStats } from "@/components/sections/portfolio-stats"
import { ClientTestimonials } from "@/components/sections/client-testimonials"

export const metadata: Metadata = {
  title: "Our Work - Limesoft Portfolio",
  description: "Explore our portfolio of successful web development projects, mobile apps, and digital solutions. Real results for real businesses.",
}

export default function WorkPage() {
  return (
    <main className="min-h-screen">
      <WorkHero />
      <PortfolioStats />
      <PortfolioGrid />
      <ClientTestimonials />
    </main>
  )
}