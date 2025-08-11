"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ExternalLink, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const portfolioItems = [
  {
    id: 1,
    title: "TechCorp E-commerce Platform",
    category: "E-commerce",
    description: "Complete e-commerce solution with custom checkout, inventory management, and analytics dashboard",
    image: "/api/placeholder/600/400",
    tech: ["Next.js", "Stripe", "Supabase", "Tailwind"],
    results: "300% increase in online sales",
    color: "from-blue-500/20 to-purple-500/20"
  },
  {
    id: 2,
    title: "HealthApp Mobile Platform",
    category: "Mobile App",
    description: "React Native app for health tracking with real-time data sync and personalized recommendations",
    image: "/api/placeholder/600/400",
    tech: ["React Native", "Firebase", "Node.js", "MongoDB"],
    results: "50k+ active users",
    color: "from-green-500/20 to-blue-500/20"
  },
  {
    id: 3,
    title: "FinanceFlow SaaS Dashboard",
    category: "Web Application",
    description: "Complex financial dashboard with real-time data visualization and reporting tools",
    image: "/api/placeholder/600/400",
    tech: ["React", "D3.js", "Python", "PostgreSQL"],
    results: "40% faster decision making",
    color: "from-orange-500/20 to-red-500/20"
  }
]

export function FeaturedPortfolio() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/50">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl mb-4">
            Featured{" "}
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Success Stories
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real projects, real results. See how we've helped businesses transform their digital presence
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <Card className="overflow-hidden h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative">
                  {/* Placeholder for now - would use actual project images */}
                  <div className={`h-48 bg-gradient-to-br ${item.color} relative overflow-hidden`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center p-4">
                        <div className="text-lg font-semibold text-foreground mb-2">
                          {item.title}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {item.category}
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="h-8 w-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <ExternalLink className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-secondary/10 text-secondary rounded-full">
                      {item.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-secondary transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 text-sm">
                    {item.description}
                  </p>
                  
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.tech.map((tech, i) => (
                      <span key={i} className="px-2 py-1 text-xs bg-muted rounded text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* Results */}
                  <div className="border-t pt-4">
                    <div className="text-sm text-muted-foreground mb-1">Results:</div>
                    <div className="text-sm font-medium text-accent">{item.results}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View All Portfolio CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button size="lg" variant="outline" className="group">
            View All Projects
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}