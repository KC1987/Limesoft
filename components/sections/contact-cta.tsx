"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Star, Users, Award, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  {
    icon: Users,
    value: "150+",
    label: "Happy Clients",
    color: "text-blue-600"
  },
  {
    icon: Award,
    value: "200+",
    label: "Projects Completed",
    color: "text-green-600"
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Client Rating",
    color: "text-yellow-600"
  },
  {
    icon: Zap,
    value: "24hr",
    label: "Response Time",
    color: "text-purple-600"
  }
]

const reasons = [
  "Free initial consultation and project assessment",
  "Transparent pricing with no hidden fees",
  "Agile development process with regular updates",
  "Dedicated project manager for seamless communication",
  "Post-launch support and maintenance included",
  "100% satisfaction guarantee on all projects"
]

export function ContactCTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/5 via-white to-secondary/5">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Get Started?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join hundreds of successful businesses that trust us with their digital transformation
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="text-center p-4 bg-card/50 backdrop-blur-sm rounded-xl border border-border"
              >
                <div className="flex justify-center mb-2">
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            )
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Reasons to Choose Us */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Why Choose Limesoft?
            </h3>
            <div className="space-y-4 mb-8">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                  </div>
                  <p className="text-muted-foreground">{reason}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#contact-form">
                <Button size="lg" className="group w-full sm:w-auto">
                  Start Your Project
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/work">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  View Our Work
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Success Story */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-card rounded-2xl p-8 shadow-xl">
              {/* Quote */}
              <div className="flex justify-center mb-6">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <div className="text-primary text-2xl font-bold">"</div>
                </div>
              </div>

              <blockquote className="text-lg text-center text-foreground leading-relaxed mb-6 font-medium">
                "Limesoft transformed our outdated e-commerce platform into a modern, 
                high-converting powerhouse. Sales increased by 300% within the first quarter!"
              </blockquote>

              {/* Rating */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Client Info */}
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">SM</span>
                  </div>
                </div>
                <div className="font-semibold text-foreground">Sarah Martinez</div>
                <div className="text-sm text-muted-foreground">CEO, TechCorp</div>
              </div>

              {/* Background decoration */}
              <div className="absolute top-4 right-4 h-16 w-16 bg-gradient-to-br from-primary/10 to-transparent rounded-full"></div>
              <div className="absolute bottom-4 left-4 h-8 w-8 bg-gradient-to-tr from-secondary/10 to-transparent rounded-full"></div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -left-4 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              ⭐ 4.9/5 Rating
            </div>
          </motion.div>
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 bg-card/50 backdrop-blur-sm rounded-2xl border border-border"
        >
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Still Have Questions?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Schedule a free 30-minute consultation call to discuss your project requirements 
            and learn how we can help bring your vision to life.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+15551234567">
              <Button size="lg" className="group">
                Call Now: (555) 123-4567
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <a href="mailto:hello@limesoftware.com">
              <Button size="lg" variant="outline">
                Send Email
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}