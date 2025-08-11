"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { ExternalLink, ArrowRight, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const portfolioItems = [
  {
    id: "techcorp-ecommerce",
    title: "TechCorp E-commerce Platform",
    category: "Web Development",
    industry: "Technology",
    description: "Complete e-commerce solution with custom checkout, inventory management, and analytics dashboard",
    image: "/api/placeholder/600/400",
    technologies: ["Next.js", "Stripe", "Supabase", "Tailwind CSS"],
    results: "300% increase in online sales",
    metrics: {
      conversionRate: "8.5%",
      pageLoadTime: "1.2s",
      salesIncrease: "300%"
    },
    featured: true,
    color: "from-blue-500/20 to-purple-500/20",
    client: "TechCorp"
  },
  {
    id: "healthapp-mobile",
    title: "HealthApp Mobile Platform",
    category: "Mobile Development",
    industry: "Healthcare",
    description: "React Native app for health tracking with real-time data sync and personalized recommendations",
    image: "/api/placeholder/600/400",
    technologies: ["React Native", "Firebase", "Node.js", "MongoDB"],
    results: "50,000+ active users",
    metrics: {
      activeUsers: "50,000+",
      appStoreRating: "4.8",
      retentionRate: "75%"
    },
    featured: true,
    color: "from-green-500/20 to-blue-500/20",
    client: "HealthApp Inc"
  },
  {
    id: "financeflow-dashboard",
    title: "FinanceFlow SaaS Dashboard",
    category: "Web Development",
    industry: "Financial Services",
    description: "Complex financial dashboard with real-time data visualization and reporting tools",
    image: "/api/placeholder/600/400",
    technologies: ["React", "D3.js", "Python", "PostgreSQL"],
    results: "40% faster decision making",
    metrics: {
      decisionSpeed: "40% faster",
      userSatisfaction: "95%",
      dataProcessing: "10x faster"
    },
    featured: true,
    color: "from-orange-500/20 to-red-500/20",
    client: "FinanceFlow"
  },
  {
    id: "retailmax-pos",
    title: "RetailMax POS System",
    category: "Web Development",
    industry: "Retail",
    description: "Modern point-of-sale system with inventory management and customer analytics",
    image: "/api/placeholder/600/400",
    technologies: ["Vue.js", "Laravel", "MySQL", "Vue Native"],
    results: "60% reduction in checkout time",
    metrics: {
      checkoutTime: "60% faster",
      inventoryAccuracy: "99.5%",
      customerSatisfaction: "92%"
    },
    featured: false,
    color: "from-purple-500/20 to-pink-500/20",
    client: "RetailMax"
  },
  {
    id: "edutech-platform",
    title: "EduTech Learning Platform",
    category: "Web Development",
    industry: "Education",
    description: "Interactive online learning platform with video streaming and progress tracking",
    image: "/api/placeholder/600/400",
    technologies: ["Next.js", "WebRTC", "Prisma", "PostgreSQL"],
    results: "85% course completion rate",
    metrics: {
      completionRate: "85%",
      studentEngagement: "4.7/5",
      videoUptime: "99.9%"
    },
    featured: false,
    color: "from-indigo-500/20 to-blue-500/20",
    client: "EduTech Solutions"
  },
  {
    id: "foodie-delivery-app",
    title: "Foodie Delivery Mobile App",
    category: "Mobile Development",
    industry: "Food & Beverage",
    description: "Food delivery app with real-time tracking and integrated payment system",
    image: "/api/placeholder/600/400",
    technologies: ["Flutter", "Node.js", "MongoDB", "Stripe"],
    results: "25,000+ orders in first month",
    metrics: {
      monthlyOrders: "25,000+",
      averageDelivery: "28 min",
      customerRating: "4.6/5"
    },
    featured: false,
    color: "from-yellow-500/20 to-orange-500/20",
    client: "Foodie Express"
  }
]

const categories = ["All", "Web Development", "Mobile Development", "UI/UX Design"]
const industries = ["All", "Technology", "Healthcare", "Financial Services", "Retail", "Education", "Food & Beverage"]

export function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedIndustry, setSelectedIndustry] = useState("All")
  const [showFilters, setShowFilters] = useState(false)

  const filteredItems = portfolioItems.filter(item => {
    const categoryMatch = selectedCategory === "All" || item.category === selectedCategory
    const industryMatch = selectedIndustry === "All" || item.industry === selectedIndustry
    return categoryMatch && industryMatch
  })

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="mx-auto max-w-7xl">
        {/* Header with Filters */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold sm:text-4xl mb-4">
              Complete{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Portfolio
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Explore our diverse range of successful projects
            </p>
          </motion.div>

          {/* Filter Toggle */}
          <div className="flex justify-center mb-6">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="group"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
              <ArrowRight className={`ml-2 h-4 w-4 transition-transform ${showFilters ? 'rotate-90' : ''}`} />
            </Button>
          </div>

          {/* Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-card rounded-lg p-6 border border-border mb-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Category Filter */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Category</h3>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className={`px-3 py-1.5 text-sm rounded-full transition-all ${
                            selectedCategory === category
                              ? 'bg-primary text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Industry Filter */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Industry</h3>
                    <div className="flex flex-wrap gap-2">
                      {industries.map((industry) => (
                        <button
                          key={industry}
                          onClick={() => setSelectedIndustry(industry)}
                          className={`px-3 py-1.5 text-sm rounded-full transition-all ${
                            selectedIndustry === industry
                              ? 'bg-primary text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {industry}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Link href={`/work/${item.id}`}>
                  <Card className="overflow-hidden h-full hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                    {/* Project Image */}
                    <div className="relative">
                      <div className={`h-48 bg-gradient-to-br ${item.color} relative overflow-hidden`}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center p-4">
                            <div className="text-lg font-semibold text-foreground mb-2">
                              {item.title}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {item.category}
                            </div>
                          </div>
                        </div>
                        
                        {/* Featured Badge */}
                        {item.featured && (
                          <div className="absolute top-4 left-4">
                            <span className="px-2 py-1 text-xs font-medium bg-primary text-white rounded-full">
                              Featured
                            </span>
                          </div>
                        )}

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="h-10 w-10 rounded-full bg-card/20 backdrop-blur-sm flex items-center justify-center">
                            <ExternalLink className="h-5 w-5 text-white" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      {/* Category & Industry */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                          {item.category}
                        </span>
                        <span className="inline-block px-3 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">
                          {item.industry}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                        {item.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.technologies.slice(0, 3).map((tech, i) => (
                          <span key={i} className="px-2 py-1 text-xs bg-muted rounded text-muted-foreground">
                            {tech}
                          </span>
                        ))}
                        {item.technologies.length > 3 && (
                          <span className="px-2 py-1 text-xs bg-muted rounded text-muted-foreground">
                            +{item.technologies.length - 3} more
                          </span>
                        )}
                      </div>

                      {/* Results */}
                      <div className="border-t pt-4">
                        <div className="text-sm text-muted-foreground mb-1">Key Result:</div>
                        <div className="text-sm font-medium text-primary">{item.results}</div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            Showing {filteredItems.length} of {portfolioItems.length} projects
          </p>
        </motion.div>
      </div>
    </section>
  )
}