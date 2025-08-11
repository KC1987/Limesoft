"use client"

import { motion } from "framer-motion"
import { 
  MessageSquare, Lightbulb, Palette, Code, 
  TestTube, Rocket, HeadphonesIcon, Users,
  CheckCircle, ArrowRight, Clock, Target
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const processSteps = [
  {
    id: 1,
    icon: MessageSquare,
    title: "Discovery & Planning",
    duration: "1-2 weeks",
    description: "We dive deep into your business goals, target audience, and technical requirements to create a comprehensive project roadmap.",
    activities: [
      "Stakeholder interviews and requirements gathering",
      "Market research and competitor analysis",
      "Technical feasibility assessment",
      "Project timeline and milestone planning"
    ],
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    id: 2,
    icon: Lightbulb,
    title: "Strategy & Architecture",
    duration: "1-2 weeks",
    description: "We design the technical architecture and create detailed specifications that will guide the entire development process.",
    activities: [
      "Information architecture design",
      "Technical stack selection",
      "Database schema planning",
      "Integration requirements mapping"
    ],
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    id: 3,
    icon: Palette,
    title: "Design & Prototyping",
    duration: "2-3 weeks",
    description: "Our designers create intuitive user experiences and stunning visual designs that align with your brand and objectives.",
    activities: [
      "User experience (UX) design",
      "User interface (UI) design",
      "Interactive prototyping",
      "Design system creation"
    ],
    color: "from-green-500/20 to-emerald-500/20"
  },
  {
    id: 4,
    icon: Code,
    title: "Development",
    duration: "4-8 weeks",
    description: "Our expert developers bring the designs to life using modern technologies and best practices for scalable, maintainable code.",
    activities: [
      "Frontend development and integration",
      "Backend API development",
      "Database implementation",
      "Third-party service integration"
    ],
    color: "from-orange-500/20 to-red-500/20"
  },
  {
    id: 5,
    icon: TestTube,
    title: "Testing & Quality Assurance",
    duration: "1-2 weeks",
    description: "Rigorous testing ensures your product works flawlessly across all devices and scenarios before launch.",
    activities: [
      "Automated and manual testing",
      "Cross-browser compatibility testing",
      "Performance optimization",
      "Security vulnerability assessment"
    ],
    color: "from-indigo-500/20 to-purple-500/20"
  },
  {
    id: 6,
    icon: Rocket,
    title: "Launch & Deployment",
    duration: "1 week",
    description: "We handle the complete deployment process and ensure a smooth transition from development to production.",
    activities: [
      "Production environment setup",
      "Domain and hosting configuration",
      "SSL certificate installation",
      "Performance monitoring setup"
    ],
    color: "from-teal-500/20 to-cyan-500/20"
  },
  {
    id: 7,
    icon: HeadphonesIcon,
    title: "Support & Maintenance",
    duration: "Ongoing",
    description: "Post-launch support ensures your digital solution continues to perform optimally and evolves with your business needs.",
    activities: [
      "24/7 monitoring and support",
      "Regular updates and security patches",
      "Performance optimization",
      "Feature enhancements and scaling"
    ],
    color: "from-rose-500/20 to-pink-500/20"
  }
]

const methodologyPrinciples = [
  {
    icon: Users,
    title: "Collaborative Approach",
    description: "We work closely with your team throughout the entire process, ensuring alignment and transparency."
  },
  {
    icon: Target,
    title: "Goal-Oriented Development",
    description: "Every decision is made with your business objectives and user needs at the forefront."
  },
  {
    icon: Clock,
    title: "Agile Methodology",
    description: "Iterative development with regular feedback cycles ensures we deliver exactly what you need."
  },
  {
    icon: CheckCircle,
    title: "Quality First",
    description: "Rigorous testing and quality assurance processes guarantee exceptional results."
  }
]

export function ServicesProcess() {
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
            Our Development{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Process
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A proven methodology that ensures successful project delivery from concept to launch
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative mb-24">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-24 left-1/2 w-0.5 h-full bg-gradient-to-b from-primary/30 via-secondary/30 to-accent/30 -translate-x-px"></div>
          
          <div className="space-y-16">
            {processSteps.map((step, index) => {
              const Icon = step.icon
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Step Number Circle */}
                  <div className="relative z-10 h-16 w-16 rounded-full bg-card border-4 border-primary/20 flex items-center justify-center shadow-lg lg:absolute lg:left-1/2 lg:-translate-x-1/2">
                    <span className="text-xl font-bold text-primary">{step.id}</span>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full lg:w-5/12 ${isEven ? 'lg:pr-16' : 'lg:pl-16'}`}>
                    <Card className={`relative overflow-hidden bg-gradient-to-br ${step.color} border-0`}>
                      <div className="absolute inset-0 bg-card/80 backdrop-blur-sm"></div>
                      <CardContent className="relative p-8">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                            <p className="text-sm text-primary font-medium">{step.duration}</p>
                          </div>
                        </div>

                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {step.description}
                        </p>

                        <div className="space-y-2">
                          {step.activities.map((activity, activityIndex) => (
                            <div key={activityIndex} className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-muted-foreground">{activity}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden lg:block w-5/12"></div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Methodology Principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-center mb-12">
            Our Development Principles
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {methodologyPrinciples.map((principle, index) => {
              const Icon = principle.icon
              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full text-center hover:shadow-lg transition-shadow group">
                    <CardContent className="p-6">
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h4 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {principle.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {principle.description}
                      </p>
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