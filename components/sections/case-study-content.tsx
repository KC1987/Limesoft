"use client"

import { motion } from "framer-motion"
import { CheckCircle, Target, Lightbulb, TrendingUp } from "lucide-react"

interface Project {
  title: string
  client: string
  challenge: string
  solution: string
  outcome: string
  images: {
    hero: string
    gallery: string[]
  }
}

interface CaseStudyContentProps {
  project: Project
}

const sections = [
  {
    title: "The Challenge",
    key: "challenge" as keyof Project,
    icon: Target,
    color: "text-red-500",
    bgColor: "bg-red-50"
  },
  {
    title: "Our Solution",
    key: "solution" as keyof Project,
    icon: Lightbulb,
    color: "text-blue-500",
    bgColor: "bg-blue-50"
  },
  {
    title: "The Outcome",
    key: "outcome" as keyof Project,
    icon: TrendingUp,
    color: "text-green-500",
    bgColor: "bg-green-50"
  }
]

export function CaseStudyContent({ project }: CaseStudyContentProps) {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="mx-auto max-w-4xl">
        {/* Case Study Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">
            Case Study{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Overview
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            How we helped {project.client} achieve their goals
          </p>
        </motion.div>

        {/* Content Sections */}
        <div className="space-y-16">
          {sections.map((section, index) => {
            const Icon = section.icon
            const content = project[section.key] as string

            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="flex items-start gap-6">
                  {/* Icon */}
                  <div className={`flex-shrink-0 h-12 w-12 rounded-xl ${section.bgColor} flex items-center justify-center`}>
                    <Icon className={`h-6 w-6 ${section.color}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4">{section.title}</h3>
                    <div className="prose prose-lg max-w-none">
                      <p className="text-muted-foreground leading-relaxed">
                        {content}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Connecting line (except for last item) */}
                {index < sections.length - 1 && (
                  <div className="absolute left-6 top-16 w-0.5 h-16 bg-gradient-to-b from-gray-200 to-transparent"></div>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-center mb-8">Project Gallery</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.images.gallery.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group cursor-pointer"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-foreground mb-2">
                      Gallery Image {index + 1}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {project.title}
                    </div>
                  </div>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="h-8 w-8 rounded-full bg-card/20 backdrop-blur-sm flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}