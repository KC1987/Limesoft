"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Coffee } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AboutCTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <Coffee className="h-12 w-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Let's work together
          </h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Ready to bring your ideas to life? We'd love to hear about your project 
            and explore how we can help you succeed.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href="/contact">
            <Button size="lg" className="group">
              Start a conversation
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          
          <Link href="/work">
            <Button size="lg" variant="outline">
              View our work
            </Button>
          </Link>
        </motion.div>

        {/* Simple divider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-200"
        >
          <p className="text-muted-foreground">
            Based worldwide • Working with clients globally
          </p>
        </motion.div>
      </div>
    </section>
  )
}