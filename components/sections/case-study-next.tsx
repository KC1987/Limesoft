"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface CaseStudyNextProps {
  currentSlug: string
  projects: string[]
}

// Project metadata for navigation
const projectMeta: Record<string, { title: string; category: string; color: string }> = {
  "techcorp-ecommerce": {
    title: "TechCorp E-commerce Platform",
    category: "Web Development",
    color: "from-blue-500/20 to-purple-500/20"
  },
  "healthapp-mobile": {
    title: "HealthApp Mobile Platform",
    category: "Mobile Development",
    color: "from-green-500/20 to-blue-500/20"
  },
  "financeflow-dashboard": {
    title: "FinanceFlow SaaS Dashboard",
    category: "Web Development",
    color: "from-orange-500/20 to-red-500/20"
  }
}

export function CaseStudyNext({ currentSlug, projects }: CaseStudyNextProps) {
  const currentIndex = projects.indexOf(currentSlug)
  const nextProject = projects[(currentIndex + 1) % projects.length]
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length]

  const nextMeta = projectMeta[nextProject]
  const prevMeta = projectMeta[prevProject]

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">
            More{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Explore other successful projects in our portfolio
          </p>
        </motion.div>

        {/* Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Previous Project */}
          {prevMeta && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link href={`/work/${prevProject}`}>
                <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <ArrowLeft className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="text-sm text-muted-foreground">Previous Project</span>
                    </div>
                    
                    <div className={`h-32 rounded-lg bg-gradient-to-br ${prevMeta.color} mb-4 flex items-center justify-center group-hover:scale-105 transition-transform`}>
                      <div className="text-center">
                        <div className="text-sm font-semibold text-foreground">
                          {prevMeta.title}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {prevMeta.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {prevMeta.category}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          )}

          {/* Next Project */}
          {nextMeta && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link href={`/work/${nextProject}`}>
                <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-end gap-4 mb-4">
                      <span className="text-sm text-muted-foreground">Next Project</span>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    
                    <div className={`h-32 rounded-lg bg-gradient-to-br ${nextMeta.color} mb-4 flex items-center justify-center group-hover:scale-105 transition-transform`}>
                      <div className="text-center">
                        <div className="text-sm font-semibold text-foreground">
                          {nextMeta.title}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {nextMeta.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {nextMeta.category}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          )}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center bg-muted/50 rounded-2xl p-12"
        >
          <h3 className="text-2xl font-bold mb-4">
            Ready to Start Your Own Success Story?
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help you achieve similar results with a custom solution 
            tailored to your business needs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="group">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/work">
              <Button size="lg" variant="outline">
                View All Projects
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}