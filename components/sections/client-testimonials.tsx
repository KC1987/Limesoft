"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    id: 1,
    client: "David Miller",
    position: "CEO",
    company: "TechCorp",
    content: "Limesoft transformed our online presence completely. The new website increased our conversions by 300% and the team was incredibly professional throughout the entire process.",
    rating: 5,
    avatar: "/api/placeholder/64/64",
    project: "E-commerce Platform"
  },
  {
    id: 2,
    client: "Lisa Zhang",
    position: "Marketing Director", 
    company: "HealthApp Inc",
    content: "Working with Limesoft was a game-changer for our mobile app. They delivered on time, on budget, and exceeded our expectations. Our users love the new interface!",
    rating: 5,
    avatar: "/api/placeholder/64/64",
    project: "Mobile Platform"
  },
  {
    id: 3,
    client: "Robert Johnson",
    position: "Founder",
    company: "FinanceFlow",
    content: "The dashboard they built for us has revolutionized how we handle financial data. The real-time analytics and intuitive design have made our decision-making 40% faster.",
    rating: 5,
    avatar: "/api/placeholder/64/64",
    project: "SaaS Dashboard"
  }
]

export function ClientTestimonials() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold sm:text-4xl mb-4">
            What Our{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Real feedback from real clients about real results
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  {/* Quote Icon */}
                  <div className="mb-6">
                    <Quote className="h-8 w-8 text-primary/20" />
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>

                  {/* Content */}
                  <blockquote className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>

                  {/* Client Info */}
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">
                        {testimonial.client.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">
                        {testimonial.client}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.position} at {testimonial.company}
                      </div>
                      <div className="text-xs text-primary font-medium">
                        {testimonial.project}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full text-sm text-primary">
            <Star className="h-4 w-4 fill-current" />
            <span>4.9/5 average client rating</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}