"use client"

import { motion } from "framer-motion"
import { Code, Smartphone, ShoppingCart, Cog, Zap, Shield } from "lucide-react"

const serviceHighlights = [
  {
    icon: Code,
    title: "Web Development",
    description: "Custom websites & web applications"
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "iOS & Android applications"
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Online stores & marketplaces"
  },
  {
    icon: Cog,
    title: "Consulting",
    description: "Technical strategy & advisory"
  }
]

const achievements = [
  {
    icon: Zap,
    value: "200+",
    label: "Projects Delivered"
  },
  {
    icon: Shield,
    value: "98%",
    label: "Success Rate"
  },
  {
    icon: Code,
    value: "50+",
    label: "Technologies"
  }
]

const floatingShapes = [
  { size: "h-16 w-16", position: "top-1/4 left-1/6", delay: 0, color: "bg-primary/10" },
  { size: "h-12 w-12", position: "top-1/3 right-1/4", delay: 0.5, color: "bg-secondary/10" },
  { size: "h-20 w-20", position: "bottom-1/3 left-1/4", delay: 1, color: "bg-accent/10" },
  { size: "h-10 w-10", position: "bottom-1/4 right-1/6", delay: 1.5, color: "bg-primary/20" },
]

export function ServicesHero() {
  return (
    <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0">
        {floatingShapes.map((shape, index) => (
          <motion.div
            key={index}
            className={`absolute ${shape.size} ${shape.position} ${shape.color} rounded-full`}
            animate={{
              y: [-12, 12, -12],
              rotate: [0, 90, 180, 270, 360],
            }}
            transition={{
              duration: 15,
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
              Digital Solutions That{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Drive Growth
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl lg:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            From custom websites to complex applications, we deliver cutting-edge 
            technology solutions that transform your business and exceed your goals.
          </motion.p>

          {/* Service Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16"
          >
            {serviceHighlights.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="group p-6 bg-card/70 backdrop-blur-sm rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-8"
          >
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <motion.div
                  key={achievement.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-foreground">
                      {achievement.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {achievement.label}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full border border-gray-200"
          >
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse"></div>
            <span className="text-sm text-muted-foreground">
              Explore our services below
            </span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="h-4 w-4 border-2 border-primary border-t-transparent rounded-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}