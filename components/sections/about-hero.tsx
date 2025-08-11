"use client"

import { motion } from "framer-motion"

export function AboutHero() {
  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="mx-auto max-w-4xl text-center">
        {/* Simple animated element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="h-16 w-16 rounded-full bg-gradient-to-r from-primary to-secondary mx-auto mb-8 flex items-center justify-center">
            <span className="text-white font-bold text-2xl">LS</span>
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl lg:text-6xl font-bold mb-8"
        >
          We're{" "}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Limesoft
          </span>
        </motion.h1>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-6 text-xl text-muted-foreground leading-relaxed"
        >
          <p>
            We're passionate digital craftspeople who believe great software 
            should be both beautiful and functional.
          </p>
          
          <p>
            Since our founding, we've helped forward-thinking businesses 
            transform their ideas into exceptional digital experiences.
          </p>
        </motion.div>
      </div>
    </section>
  )
}