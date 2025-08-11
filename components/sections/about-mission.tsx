"use client"

import { motion } from "framer-motion"
import { Heart, Target, Zap } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Passion",
    description: "We love what we do and it shows in every project we deliver."
  },
  {
    icon: Target,
    title: "Precision",
    description: "Every detail matters. We craft solutions with meticulous attention."
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Fast, reliable, and scalable. We build for the long term."
  }
]

export function AboutMission() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="mx-auto max-w-6xl">
        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <blockquote className="text-2xl lg:text-3xl font-medium text-foreground leading-relaxed max-w-4xl mx-auto">
            "Our mission is simple: create digital experiences that{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              matter
            </span>
            . We partner with businesses who aren't afraid to think differently."
          </blockquote>
        </motion.div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="h-16 w-16 rounded-full bg-card shadow-lg flex items-center justify-center mx-auto mb-6">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}