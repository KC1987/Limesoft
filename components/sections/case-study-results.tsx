"use client"

import { motion } from "framer-motion"
import { TrendingUp, Users, Clock, Star, DollarSign, Target } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface Project {
  title: string
  results: Record<string, string>
}

interface CaseStudyResultsProps {
  project: Project
}

// Map result keys to icons and colors
const resultConfig: Record<string, { icon: any; color: string; bgColor: string; label: string }> = {
  salesIncrease: { icon: DollarSign, color: "text-green-600", bgColor: "bg-green-50", label: "Sales Increase" },
  conversionRate: { icon: Target, color: "text-blue-600", bgColor: "bg-blue-50", label: "Conversion Rate" },
  pageLoadTime: { icon: Clock, color: "text-purple-600", bgColor: "bg-purple-50", label: "Page Load Time" },
  cartAbandonment: { icon: TrendingUp, color: "text-red-600", bgColor: "bg-red-50", label: "Cart Abandonment" },
  adminEfficiency: { icon: TrendingUp, color: "text-indigo-600", bgColor: "bg-indigo-50", label: "Admin Efficiency" },
  customerSatisfaction: { icon: Star, color: "text-yellow-600", bgColor: "bg-yellow-50", label: "Customer Satisfaction" },
  activeUsers: { icon: Users, color: "text-green-600", bgColor: "bg-green-50", label: "Active Users" },
  appStoreRating: { icon: Star, color: "text-yellow-600", bgColor: "bg-yellow-50", label: "App Store Rating" },
  retentionRate: { icon: TrendingUp, color: "text-blue-600", bgColor: "bg-blue-50", label: "Retention Rate" },
  dataAccuracy: { icon: Target, color: "text-green-600", bgColor: "bg-green-50", label: "Data Accuracy" },
  syncSpeed: { icon: Clock, color: "text-purple-600", bgColor: "bg-purple-50", label: "Sync Speed" },
  userEngagement: { icon: TrendingUp, color: "text-blue-600", bgColor: "bg-blue-50", label: "User Engagement" },
  decisionSpeed: { icon: Clock, color: "text-green-600", bgColor: "bg-green-50", label: "Decision Speed" },
  userSatisfaction: { icon: Star, color: "text-yellow-600", bgColor: "bg-yellow-50", label: "User Satisfaction" },
  dataProcessing: { icon: TrendingUp, color: "text-purple-600", bgColor: "bg-purple-50", label: "Data Processing" },
  reportGeneration: { icon: Clock, color: "text-blue-600", bgColor: "bg-blue-50", label: "Report Generation" },
  clientRetention: { icon: Users, color: "text-green-600", bgColor: "bg-green-50", label: "Client Retention" },
  systemUptime: { icon: Target, color: "text-green-600", bgColor: "bg-green-50", label: "System Uptime" }
}

export function CaseStudyResults({ project }: CaseStudyResultsProps) {
  const resultEntries = Object.entries(project.results)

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
          <h2 className="text-3xl font-bold mb-4">
            Measurable{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Results
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The impact of our work speaks for itself through concrete metrics and improvements
          </p>
        </motion.div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {resultEntries.map(([key, value], index) => {
            const config = resultConfig[key] || { 
              icon: TrendingUp, 
              color: "text-primary", 
              bgColor: "bg-primary/5", 
              label: key.charAt(0).toUpperCase() + key.slice(1) 
            }
            const Icon = config.icon

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-xl ${config.bgColor} flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`h-6 w-6 ${config.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-2xl font-bold text-foreground mb-1">
                          {value}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {config.label}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Success Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/5 rounded-full">
            <TrendingUp className="h-5 w-5 text-primary" />
            <span className="text-primary font-medium">
              Project completed successfully with outstanding results
            </span>
          </div>
        </motion.div>

        {/* Key Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8">Key Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {resultEntries.slice(0, 3).map(([key, value], index) => {
              const config = resultConfig[key] || { 
                icon: TrendingUp, 
                color: "text-primary", 
                bgColor: "bg-primary/5", 
                label: key.charAt(0).toUpperCase() + key.slice(1) 
              }

              return (
                <div key={key} className="text-center">
                  <div className={`inline-flex h-16 w-16 rounded-full ${config.bgColor} items-center justify-center mb-4`}>
                    <config.icon className={`h-8 w-8 ${config.color}`} />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{value}</div>
                  <div className="text-muted-foreground">{config.label}</div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}