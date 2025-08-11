"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Phone, Mail, Calendar, Star, Users, Award, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  {
    icon: Users,
    value: "150+",
    label: "Happy Clients"
  },
  {
    icon: Award,
    value: "200+",
    label: "Projects Completed"
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Average Rating"
  },
  {
    icon: Zap,
    value: "24hr",
    label: "Response Time"
  }
]

const pricingTiers = [
  {
    name: "Starter",
    description: "Perfect for small businesses and startups",
    price: "Starting at $5,000",
    features: [
      "Custom website design",
      "Responsive mobile layout",
      "Content management system",
      "SEO optimization",
      "3 months free support",
      "Domain & hosting setup"
    ],
    popular: false,
    color: "border-gray-200"
  },
  {
    name: "Professional",
    description: "Ideal for growing businesses",
    price: "Starting at $15,000",
    features: [
      "Everything in Starter",
      "Custom web application",
      "Advanced integrations",
      "E-commerce functionality",
      "Performance optimization",
      "6 months free support",
      "Priority support"
    ],
    popular: true,
    color: "border-primary ring-2 ring-primary/20"
  },
  {
    name: "Enterprise",
    description: "For large organizations with complex needs",
    price: "Custom Pricing",
    features: [
      "Everything in Professional",
      "Complex system integrations",
      "Custom API development",
      "Advanced security features",
      "Dedicated project manager",
      "12 months free support",
      "24/7 priority support"
    ],
    popular: false,
    color: "border-gray-200"
  }
]

const testimonials = [
  {
    text: "Limesoft delivered our project on time and exceeded our expectations. The quality of work is outstanding.",
    author: "Sarah Johnson",
    company: "TechCorp",
    rating: 5
  },
  {
    text: "Working with their team was seamless. They understood our vision and brought it to life perfectly.",
    author: "Mike Chen",
    company: "HealthApp",
    rating: 5
  },
  {
    text: "The ROI from our new platform has been incredible. Best investment we've made in years.",
    author: "Lisa Rodriguez",
    company: "RetailMax",
    rating: 5
  }
]

export function ServicesCTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/5 via-white to-secondary/5">
      <div className="mx-auto max-w-7xl">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Industry Leaders
            </span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Join hundreds of successful businesses that have transformed their digital presence with our services
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-border"
                >
                  <Icon className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl lg:text-3xl font-bold text-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Pricing Tiers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h3 className="text-2xl font-bold text-center mb-12">Choose Your Service Package</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}
                
                <Card className={`h-full ${tier.color} ${tier.popular ? 'transform scale-105' : ''}`}>
                  <CardContent className="p-8">
                    <div className="text-center mb-8">
                      <h4 className="text-2xl font-bold text-foreground mb-2">{tier.name}</h4>
                      <p className="text-muted-foreground mb-4">{tier.description}</p>
                      <div className="text-3xl font-bold text-primary">{tier.price}</div>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {tier.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-2"></div>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button 
                      className={`w-full group ${tier.popular ? '' : 'variant-outline'}`}
                      variant={tier.popular ? 'default' : 'outline'}
                    >
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-center mb-12">What Our Clients Say</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    
                    <blockquote className="text-muted-foreground mb-4 italic leading-relaxed">
                      "{testimonial.text}"
                    </blockquote>
                    
                    <div className="text-sm">
                      <div className="font-semibold text-foreground">{testimonial.author}</div>
                      <div className="text-muted-foreground">{testimonial.company}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center p-12 bg-card/50 backdrop-blur-sm rounded-2xl border border-border"
        >
          <h3 className="text-3xl font-bold text-foreground mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss your ideas and create a custom solution that drives your business forward. 
            Get a free consultation and project estimate today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact">
              <Button size="lg" className="group">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            
            <div className="flex items-center gap-4">
              <a href="tel:+15551234567" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </a>
              <span className="text-muted-foreground">•</span>
              <a href="mailto:hello@limesoftware.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-4 w-4" />
                <span>hello@limesoftware.com</span>
              </a>
            </div>
          </div>

          {/* Guarantee Badge */}
          <div className="inline-flex items-center gap-2 mt-8 px-4 py-2 bg-primary/10 rounded-full">
            <Calendar className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Free consultation • No obligation • 24hr response time
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}