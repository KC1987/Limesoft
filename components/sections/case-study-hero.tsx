"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Calendar, Clock, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Project {
  title: string
  client: string
  category: string
  industry: string
  description: string
  liveUrl?: string
  completionDate: string
  duration: string
  teamSize: number
  technologies: string[]
  services: string[]
  images: {
    hero: string
    gallery: string[]
  }
}

interface CaseStudyHeroProps {
  project: Project
}

export function CaseStudyHero({ project }: CaseStudyHeroProps) {
  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Link href="/work">
            <Button variant="ghost" size="sm" className="group">
              <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Portfolio
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Project Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Category & Industry */}
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
                {project.category}
              </span>
              <span className="px-3 py-1 text-sm font-medium bg-gray-100 text-gray-600 rounded-full">
                {project.industry}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              {project.title}
            </h1>

            {/* Client */}
            <p className="text-xl text-muted-foreground mb-6">
              for <span className="font-semibold text-foreground">{project.client}</span>
            </p>

            {/* Description */}
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {project.description}
            </p>

            {/* Project Details */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                  <div className="font-semibold">{project.completionDate}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Duration</div>
                  <div className="font-semibold">{project.duration}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Team Size</div>
                  <div className="font-semibold">{project.teamSize} people</div>
                </div>
              </div>

              {project.liveUrl && (
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <ExternalLink className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Live Site</div>
                    <a 
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-primary hover:underline"
                    >
                      View Project
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Services */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Services Provided</h3>
              <div className="flex flex-wrap gap-2">
                {project.services.map((service) => (
                  <span 
                    key={service}
                    className="px-3 py-1.5 text-sm bg-card border border-border rounded-full text-muted-foreground"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span 
                    key={tech}
                    className="px-3 py-1.5 text-sm bg-muted rounded-full text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Project Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-2xl font-bold text-foreground mb-4">
                    {project.title}
                  </div>
                  <div className="text-muted-foreground">
                    Project Screenshot
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute top-4 right-4 h-4 w-4 rounded-full bg-primary animate-pulse"></div>
              <div className="absolute bottom-6 left-6 h-2 w-16 bg-secondary/50 rounded-full"></div>
              <div className="absolute top-1/2 left-4 h-6 w-6 rounded bg-accent/30"></div>
            </div>

            {/* Background decoration */}
            <div className="absolute -z-10 -top-4 -right-4 h-full w-full rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5"></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}