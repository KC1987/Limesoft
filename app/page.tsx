import { Hero } from "@/components/sections/hero"
import { ServicesOverview } from "@/components/sections/services-overview"
import { FeaturedPortfolio } from "@/components/sections/featured-portfolio"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <ServicesOverview />
      <FeaturedPortfolio />
    </div>
  )
}
