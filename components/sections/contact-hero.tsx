"use client"

import { motion } from "framer-motion"
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react"

const floatingShapes = [
  { size: "h-16 w-16", position: "top-1/4 left-1/4", delay: 0, color: "bg-primary/10" },
  { size: "h-12 w-12", position: "top-1/3 right-1/4", delay: 0.5, color: "bg-secondary/10" },
  { size: "h-20 w-20", position: "bottom-1/3 left-1/6", delay: 1, color: "bg-accent/10" },
  { size: "h-8 w-8", position: "bottom-1/4 right-1/3", delay: 1.5, color: "bg-primary/20" },
]

const quickContact = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567"
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@limesoftware.com",
    href: "mailto:hello@limesoftware.com"
  },
  {
    icon: MessageCircle,
    label: "Live Chat",
    value: "Start Conversation",
    href: "#contact-form"
  }
]

export function ContactHero() {
  return (
    <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0">
        {floatingShapes.map((shape, index) => (
          <motion.div
            key={index}
            className={`absolute ${shape.size} ${shape.position} ${shape.color} rounded-full`}
            animate={{
              y: [-10, 10, -10],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 8,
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
              Let's Build Something{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Amazing Together
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl lg:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Ready to transform your ideas into reality? Get in touch with our expert team 
            for a free consultation and discover how we can help your business grow.
          </motion.p>

          {/* Quick Contact Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16"
          >
            {quickContact.map((contact, index) => {
              const Icon = contact.icon
              return (
                <motion.a
                  key={contact.label}
                  href={contact.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="group p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {contact.label}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {contact.value}
                      </div>
                    </div>
                  </div>
                </motion.a>
              )
            })}
          </motion.div>

          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full border border-gray-200"
          >
            <MapPin className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">
              Available Worldwide • Remote & On-site
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}