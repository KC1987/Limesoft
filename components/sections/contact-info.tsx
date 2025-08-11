"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, Globe, MessageCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const contactDetails = [
  {
    icon: Globe,
    title: "Remote Services",
    details: [
      "Available worldwide",
      "Virtual meetings & consultations",
      "On-site visits when needed"
    ],
    color: "text-blue-600",
    bgColor: "bg-blue-50"
  },
  {
    icon: Phone,
    title: "Call Us",
    details: [
      "Main: +1 (555) 123-4567",
      "Support: +1 (555) 123-4568",
      "Available 9 AM - 6 PM PST"
    ],
    color: "text-green-600",
    bgColor: "bg-green-50"
  },
  {
    icon: Mail,
    title: "Email Us",
    details: [
      "General: hello@limesoftware.com",
      "Sales: sales@limesoftware.com",
      "Support: support@limesoftware.com"
    ],
    color: "text-purple-600",
    bgColor: "bg-purple-50"
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: [
      "Monday - Friday: 9:00 AM - 6:00 PM",
      "Saturday: 10:00 AM - 4:00 PM",
      "Sunday: Closed"
    ],
    color: "text-orange-600",
    bgColor: "bg-orange-50"
  }
]

const socialLinks = [
  {
    icon: Globe,
    name: "Website",
    value: "limesoftware.com",
    href: "https://limesoftware.com"
  },
  {
    icon: MessageCircle,
    name: "LinkedIn",
    value: "@limesoftware",
    href: "https://linkedin.com/company/limesoftware"
  },
  {
    icon: MessageCircle,
    name: "Twitter",
    value: "@limesoftware",
    href: "https://twitter.com/limesoftware"
  }
]

const remoteFeatures = [
  "24/7 availability across time zones",
  "Secure communication channels",
  "Real-time collaboration tools",
  "Regular video check-ins",
  "Flexible meeting schedules"
]

export function ContactInfo() {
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
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Get in{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Multiple ways to reach us - choose what works best for you
          </p>
        </motion.div>

        {/* Contact Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactDetails.map((contact, index) => {
            const Icon = contact.icon
            return (
              <motion.div
                key={contact.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className={`h-12 w-12 rounded-xl ${contact.bgColor} flex items-center justify-center mb-4`}>
                      <Icon className={`h-6 w-6 ${contact.color}`} />
                    </div>
                    <h3 className="font-semibold text-foreground mb-3">{contact.title}</h3>
                    <div className="space-y-1">
                      {contact.details.map((detail, i) => (
                        <p key={i} className="text-sm text-muted-foreground">{detail}</p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Remote Work Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                <div className="text-center p-8">
                  <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Global Reach</h3>
                  <p className="text-muted-foreground mb-4">
                    Working with clients worldwide through remote collaboration
                  </p>
                  <div className="text-sm text-muted-foreground">
                    Seamless communication across all time zones
                  </div>
                </div>
              </div>
              
              {/* Map overlay info */}
              <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 shadow-md">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-primary animate-pulse"></div>
                  <span className="text-sm font-medium">Always Connected</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Remote Work Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h3 className="text-2xl font-bold text-foreground mb-6">How We Work</h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We believe great work knows no boundaries. Our distributed team collaborates 
              seamlessly with clients worldwide, delivering exceptional results through modern 
              remote work practices and cutting-edge communication tools.
            </p>

            {/* Remote Work Benefits */}
            <div className="mb-8">
              <h4 className="font-semibold text-foreground mb-4">Our Approach</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {remoteFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Connect Online</h4>
              <div className="space-y-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors group"
                    >
                      <Icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      <div>
                        <div className="font-medium text-foreground">{social.name}</div>
                        <div className="text-sm text-muted-foreground">{social.value}</div>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}