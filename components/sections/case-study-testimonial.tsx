"use client"

import { motion } from "framer-motion"
import { Quote, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface Project {
  title: string
  testimonial: {
    content: string
    client: string
    position: string
    company: string
  }
}

interface CaseStudyTestimonialProps {
  project: Project
}

export function CaseStudyTestimonial({ project }: CaseStudyTestimonialProps) {
  const { testimonial } = project

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">
            Client{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Testimonial
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            What our client had to say about this project
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/5 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-secondary/5 to-transparent"></div>

            <CardContent className="p-12 relative">
              {/* Quote Icon */}
              <div className="flex justify-center mb-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Quote className="h-8 w-8 text-primary" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex justify-center gap-1 mb-8">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Testimonial Content */}
              <blockquote className="text-xl lg:text-2xl text-center text-foreground leading-relaxed mb-8 font-medium">
                "{testimonial.content}"
              </blockquote>

              {/* Client Info */}
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 flex items-center justify-center">
                    <span className="text-lg font-semibold text-primary">
                      {testimonial.client.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>
                
                <div className="font-semibold text-foreground text-lg mb-1">
                  {testimonial.client}
                </div>
                <div className="text-muted-foreground mb-1">
                  {testimonial.position}
                </div>
                <div className="text-primary font-medium">
                  {testimonial.company}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Additional context */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="text-sm text-muted-foreground">
              5-star review for {project.title}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}