import { Metadata } from "next"
import { notFound } from "next/navigation"
import { CaseStudyHero } from "@/components/sections/case-study-hero"
import { CaseStudyContent } from "@/components/sections/case-study-content"
import { CaseStudyResults } from "@/components/sections/case-study-results"
import { CaseStudyTestimonial } from "@/components/sections/case-study-testimonial"
import { CaseStudyNext } from "@/components/sections/case-study-next"

// This would typically come from your database
const projects = {
  "techcorp-ecommerce": {
    title: "TechCorp E-commerce Platform",
    client: "TechCorp",
    category: "Web Development",
    industry: "Technology",
    description: "Complete e-commerce solution with custom checkout, inventory management, and analytics dashboard",
    liveUrl: "https://techcorp-demo.com",
    completionDate: "August 2023",
    duration: "4 months",
    teamSize: 4,
    technologies: ["Next.js", "TypeScript", "Stripe", "Supabase", "Tailwind CSS", "Vercel"],
    services: ["Web Development", "UI/UX Design", "Digital Strategy"],
    challenge: "TechCorp needed a modern e-commerce platform to replace their outdated system and compete in the digital marketplace. Their existing solution was slow, difficult to manage, and didn't provide the analytics they needed to make informed business decisions.",
    solution: "We built a comprehensive e-commerce platform using Next.js for optimal performance and SEO. The solution includes a custom admin dashboard, real-time inventory management, integrated payment processing with Stripe, and advanced analytics to track customer behavior and sales performance.",
    outcome: "The new platform launched successfully and immediately showed impressive results. TechCorp saw a 300% increase in online sales within the first quarter, and their cart abandonment rate dropped by 50%. The admin team now has powerful tools to manage products, track inventory, and analyze customer data.",
    results: {
      salesIncrease: "300%",
      conversionRate: "8.5%",
      pageLoadTime: "1.2s",
      cartAbandonment: "-50%",
      adminEfficiency: "+65%",
      customerSatisfaction: "4.8/5"
    },
    testimonial: {
      content: "Limesoft transformed our online presence completely. The new website increased our conversions by 300% and the team was incredibly professional throughout the entire process.",
      client: "David Miller",
      position: "CEO",
      company: "TechCorp"
    },
    images: {
      hero: "/api/placeholder/1200/600",
      gallery: [
        "/api/placeholder/800/500",
        "/api/placeholder/800/500", 
        "/api/placeholder/800/500"
      ]
    }
  },
  "healthapp-mobile": {
    title: "HealthApp Mobile Platform",
    client: "HealthApp Inc",
    category: "Mobile Development",
    industry: "Healthcare",
    description: "React Native app for health tracking with real-time data sync and personalized recommendations",
    completionDate: "September 2023",
    duration: "5 months",
    teamSize: 5,
    technologies: ["React Native", "Node.js", "Firebase", "MongoDB", "TypeScript", "Expo"],
    services: ["Mobile Development", "UI/UX Design", "Backend Development"],
    challenge: "HealthApp Inc wanted to create a comprehensive mobile health platform that could sync data across devices, provide personalized recommendations, and maintain HIPAA compliance while delivering an intuitive user experience.",
    solution: "We developed a React Native application with a robust backend infrastructure. The app features real-time data synchronization, personalized health insights powered by machine learning, and a secure, HIPAA-compliant architecture. We also implemented push notifications and offline functionality.",
    outcome: "The app launched to great success with over 50,000 active users in the first six months. It achieved a 4.8-star rating on both app stores and has maintained a 75% user retention rate. The health insights feature has been particularly well-received by users.",
    results: {
      activeUsers: "50,000+",
      appStoreRating: "4.8",
      retentionRate: "75%",
      dataAccuracy: "99.2%",
      syncSpeed: "< 2s",
      userEngagement: "+120%"
    },
    testimonial: {
      content: "Working with Limesoft was a game-changer for our mobile app. They delivered on time, on budget, and exceeded our expectations. Our users love the new interface!",
      client: "Lisa Zhang",
      position: "Marketing Director",
      company: "HealthApp Inc"
    },
    images: {
      hero: "/api/placeholder/1200/600",
      gallery: [
        "/api/placeholder/800/500",
        "/api/placeholder/800/500",
        "/api/placeholder/800/500"
      ]
    }
  },
  "financeflow-dashboard": {
    title: "FinanceFlow SaaS Dashboard",
    client: "FinanceFlow",
    category: "Web Development", 
    industry: "Financial Services",
    description: "Complex financial dashboard with real-time data visualization and reporting tools",
    completionDate: "October 2023",
    duration: "6 months",
    teamSize: 6,
    technologies: ["React", "TypeScript", "D3.js", "Python", "PostgreSQL", "Redis", "Docker"],
    services: ["Web Development", "Data Visualization", "Backend Development"],
    challenge: "FinanceFlow needed a sophisticated dashboard to help their clients make faster, data-driven financial decisions. The existing system was slow and lacked the advanced visualization capabilities required for complex financial data analysis.",
    solution: "We created a comprehensive SaaS dashboard using React and D3.js for powerful data visualizations. The backend, built with Python and PostgreSQL, processes large datasets in real-time. We implemented advanced filtering, custom reporting tools, and interactive charts that make complex financial data easy to understand.",
    outcome: "The new dashboard has revolutionized how FinanceFlow's clients interact with their financial data. Decision-making speed increased by 40%, and client satisfaction scores improved significantly. The platform now serves as a competitive advantage for FinanceFlow in the financial services market.",
    results: {
      decisionSpeed: "40% faster",
      userSatisfaction: "95%",
      dataProcessing: "10x faster",
      reportGeneration: "85% faster",
      clientRetention: "+25%",
      systemUptime: "99.9%"
    },
    testimonial: {
      content: "The dashboard they built for us has revolutionized how we handle financial data. The real-time analytics and intuitive design have made our decision-making 40% faster.",
      client: "Robert Johnson",
      position: "Founder",
      company: "FinanceFlow"
    },
    images: {
      hero: "/api/placeholder/1200/600",
      gallery: [
        "/api/placeholder/800/500",
        "/api/placeholder/800/500",
        "/api/placeholder/800/500"
      ]
    }
  }
}

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projects[params.slug as keyof typeof projects]

  if (!project) {
    return {
      title: "Project Not Found - Limesoft",
    }
  }

  return {
    title: `${project.title} - Case Study | Limesoft`,
    description: project.description,
    openGraph: {
      title: `${project.title} - Case Study`,
      description: project.description,
      images: [project.images.hero],
    },
  }
}

export default function CaseStudyPage({ params }: Props) {
  const project = projects[params.slug as keyof typeof projects]

  if (!project) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <CaseStudyHero project={project} />
      <CaseStudyContent project={project} />
      <CaseStudyResults project={project} />
      <CaseStudyTestimonial project={project} />
      <CaseStudyNext currentSlug={params.slug} projects={Object.keys(projects)} />
    </main>
  )
}

export async function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({
    slug,
  }))
}