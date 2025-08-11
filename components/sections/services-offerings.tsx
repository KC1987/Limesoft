"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { 
  Code, Smartphone, ShoppingCart, Cog, 
  Monitor, Globe, Palette, Database, 
  Zap, Shield, Search, BarChart3,
  CheckCircle, ArrowRight, Star
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const services = [
  {
    id: "web-development",
    icon: Code,
    title: "Web Development",
    subtitle: "Custom websites & web applications",
    description: "We create stunning, responsive websites and powerful web applications that deliver exceptional user experiences and drive business growth.",
    features: [
      "Custom Website Design & Development",
      "Responsive Mobile-First Design",
      "Content Management Systems",
      "Progressive Web Applications (PWA)",
      "API Integration & Development",
      "Performance Optimization",
      "SEO-Friendly Architecture",
      "Ongoing Maintenance & Support"
    ],
    technologies: ["React", "Next.js", "Vue.js", "Node.js", "TypeScript", "Tailwind CSS"],
    pricing: "Starting from $5,000",
    timeline: "4-12 weeks",
    color: "from-blue-500/20 to-purple-500/20",
    borderColor: "border-blue-500/20",
    testimonial: {
      text: "Limesoft transformed our online presence completely. Our new website increased conversions by 300%!",
      author: "Sarah Johnson",
      company: "TechCorp"
    }
  },
  {
    id: "mobile-apps",
    icon: Smartphone,
    title: "Mobile App Development",
    subtitle: "iOS & Android applications",
    description: "Native and cross-platform mobile applications that provide seamless user experiences across all devices and operating systems.",
    features: [
      "Native iOS & Android Development",
      "Cross-Platform Solutions (React Native, Flutter)",
      "UI/UX Design for Mobile",
      "App Store Optimization",
      "Push Notifications & Analytics",
      "Offline Functionality",
      "Third-Party Integrations",
      "App Maintenance & Updates"
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Expo"],
    pricing: "Starting from $15,000",
    timeline: "8-16 weeks",
    color: "from-green-500/20 to-blue-500/20",
    borderColor: "border-green-500/20",
    testimonial: {
      text: "Our mobile app has over 50,000 downloads and 4.8-star rating thanks to their exceptional development work.",
      author: "Mike Chen",
      company: "HealthApp"
    }
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce Development",
    subtitle: "Online stores & marketplaces",
    description: "Comprehensive e-commerce solutions that maximize sales and provide exceptional shopping experiences for your customers.",
    features: [
      "Custom E-commerce Platforms",
      "Shopping Cart & Checkout Systems",
      "Payment Gateway Integration",
      "Inventory Management",
      "Order Processing & Fulfillment",
      "Customer Account Management",
      "Analytics & Reporting",
      "Multi-vendor Marketplace Solutions"
    ],
    technologies: ["Shopify", "WooCommerce", "Magento", "Stripe", "PayPal", "Next.js"],
    pricing: "Starting from $10,000",
    timeline: "6-14 weeks",
    color: "from-orange-500/20 to-red-500/20",
    borderColor: "border-orange-500/20",
    testimonial: {
      text: "Our e-commerce platform now processes over $1M in sales monthly. The ROI has been incredible.",
      author: "Lisa Rodriguez",
      company: "RetailMax"
    }
  },
  {
    id: "consulting",
    icon: Cog,
    title: "Technical Consulting",
    subtitle: "Strategy & advisory services",
    description: "Expert technical guidance to help you make informed decisions about your technology stack, architecture, and digital strategy.",
    features: [
      "Technology Stack Assessment",
      "Digital Transformation Strategy",
      "Code Review & Architecture Analysis",
      "Performance Optimization Consulting",
      "Security Audits & Recommendations",
      "Scalability Planning",
      "Team Training & Mentoring",
      "Project Planning & Management"
    ],
    technologies: ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "CI/CD"],
    pricing: "Starting from $200/hour",
    timeline: "1-8 weeks",
    color: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/20",
    testimonial: {
      text: "Their consulting helped us scale our platform to handle 10x more traffic without issues.",
      author: "David Park",
      company: "FinanceFlow"
    }
  }
]

const additionalServices = [
  { icon: Monitor, title: "UI/UX Design", description: "User-centered design solutions" },
  { icon: Globe, title: "Domain & Hosting", description: "Complete hosting solutions" },
  { icon: Palette, title: "Branding", description: "Visual identity & brand design" },
  { icon: Database, title: "Database Design", description: "Scalable data architecture" },
  { icon: Zap, title: "Performance Optimization", description: "Speed & efficiency improvements" },
  { icon: Shield, title: "Security Audits", description: "Comprehensive security reviews" },
  { icon: Search, title: "SEO Services", description: "Search engine optimization" },
  { icon: BarChart3, title: "Analytics Setup", description: "Data tracking & reporting" }
]

export function ServicesOfferings() {
  const [activeService, setActiveService] = useState(services[0].id)

  const activeServiceData = services.find(service => service.id === activeService) || services[0]

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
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
            Our{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Service Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <button
                key={service.id}
                onClick={() => setActiveService(service.id)}
                className={`flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-300 ${
                  activeService === service.id
                    ? 'bg-primary text-white shadow-lg scale-105'
                    : 'bg-card text-muted-foreground hover:text-primary hover:shadow-md border border-border'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{service.title}</span>
              </button>
            )
          })}
        </motion.div>

        {/* Active Service Detail */}
        <motion.div
          key={activeService}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <div className={`relative rounded-3xl bg-gradient-to-br ${activeServiceData.color} p-1`}>
            <Card className="bg-card m-0 border-0">
              <CardContent className="p-8 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {/* Service Info */}
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <activeServiceData.icon className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-foreground mb-2">
                          {activeServiceData.title}
                        </h3>
                        <p className="text-lg text-muted-foreground">
                          {activeServiceData.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                      {activeServiceData.description}
                    </p>

                    {/* Key Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                      <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <BarChart3 className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">Pricing</div>
                          <div className="text-sm text-muted-foreground">{activeServiceData.pricing}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Zap className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">Timeline</div>
                          <div className="text-sm text-muted-foreground">{activeServiceData.timeline}</div>
                        </div>
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="mb-8">
                      <h4 className="font-semibold text-foreground mb-3">Technologies We Use</h4>
                      <div className="flex flex-wrap gap-2">
                        {activeServiceData.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-sm bg-card border border-border rounded-full text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Button className="group">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>

                  {/* Features List */}
                  <div>
                    <h4 className="text-xl font-semibold text-foreground mb-6">What's Included</h4>
                    <div className="space-y-4 mb-8">
                      {activeServiceData.features.map((feature, index) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Testimonial */}
                    <Card className="bg-primary/5 border-primary/20">
                      <CardContent className="p-6">
                        <div className="flex gap-1 mb-3">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                          ))}
                        </div>
                        <blockquote className="text-foreground mb-4 font-medium">
                          "{activeServiceData.testimonial.text}"
                        </blockquote>
                        <div className="text-sm text-muted-foreground">
                          <span className="font-semibold">{activeServiceData.testimonial.author}</span>
                          {" • "}
                          <span>{activeServiceData.testimonial.company}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Additional Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-center mb-8">Additional Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow group cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h4 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {service.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}