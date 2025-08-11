"use client"

import { motion } from "framer-motion"
import { FileText, Scale, CheckCircle, AlertTriangle } from "lucide-react"

const agreementFeatures = [
  {
    icon: FileText,
    title: "Clear Terms",
    description: "Straightforward service agreements"
  },
  {
    icon: Scale,
    title: "Fair Practices",
    description: "Balanced rights and responsibilities"
  },
  {
    icon: CheckCircle,
    title: "Service Quality",
    description: "Professional standards guaranteed"
  },
  {
    icon: AlertTriangle,
    title: "Important Info",
    description: "Key terms and conditions explained"
  }
]

const floatingShapes = [
  { size: "h-10 w-10", position: "top-1/4 left-1/5", delay: 0, color: "bg-primary/10" },
  { size: "h-14 w-14", position: "top-1/3 right-1/5", delay: 0.5, color: "bg-secondary/10" },
  { size: "h-8 w-8", position: "bottom-1/3 left-1/3", delay: 1, color: "bg-accent/10" },
  { size: "h-12 w-12", position: "bottom-1/4 right-1/4", delay: 1.5, color: "bg-primary/20" },
]

export function TermsHero() {
  return (
    <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0">
        {floatingShapes.map((shape, index) => (
          <motion.div
            key={index}
            className={`absolute ${shape.size} ${shape.position} ${shape.color} rounded-full`}
            animate={{
              y: [-6, 6, -6],
              rotate: [0, 45, 90, 135, 180, 225, 270, 315, 360],
            }}
            transition={{
              duration: 12,
              delay: shape.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Terms of{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Service
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl lg:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            These terms govern your use of our services and establish the foundation 
            for our professional relationship and mutual responsibilities.
          </motion.p>

          {/* Agreement Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12"
          >
            {agreementFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="p-6 bg-card/70 backdrop-blur-sm rounded-2xl border border-border hover:shadow-lg transition-all duration-300"
                >
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Effective Date */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full border border-gray-200"
          >
            <div className="h-2 w-2 rounded-full bg-primary"></div>
            <span className="text-sm text-muted-foreground">
              Effective Date: January 2025
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}