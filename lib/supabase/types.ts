export interface Project {
  id: string
  title: string
  slug: string
  description?: string
  client_name?: string
  industry?: string
  services?: string[]
  technologies?: string[]
  featured_image?: string
  gallery_images?: string[]
  case_study_content?: Record<string, any>
  results_metrics?: Record<string, any>
  testimonial_id?: string
  live_url?: string
  completion_date?: string
  featured?: boolean
  created_at: string
  updated_at: string
  testimonials?: Testimonial
}

export interface Testimonial {
  id: string
  client_name: string
  client_position?: string
  company_name?: string
  content: string
  rating?: number
  avatar_url?: string
  project_id?: string
  featured?: boolean
  created_at: string
}

export interface TeamMember {
  id: string
  name: string
  position: string
  bio?: string
  avatar_url?: string
  social_links?: Record<string, string>
  skills?: string[]
  order_index?: number
  created_at: string
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt?: string
  content?: string
  author_id?: string
  categories?: string[]
  tags?: string[]
  featured_image?: string
  published_at?: string
  status: 'draft' | 'published' | 'archived'
  created_at: string
  updated_at: string
  author?: TeamMember
}

export interface ContactSubmission {
  id: string
  name: string
  email: string
  company?: string
  project_type?: string
  budget_range?: string
  timeline?: string
  message: string
  status: 'new' | 'contacted' | 'qualified' | 'closed'
  created_at: string
}

export interface Service {
  id: string
  title: string
  slug: string
  description?: string
  icon?: string
  features?: string[]
  pricing_tiers?: Record<string, any>
  order_index?: number
  created_at: string
}

export interface ProjectMilestone {
  id: string
  project_id: string
  title: string
  description?: string
  status: 'pending' | 'in_progress' | 'completed' | 'blocked'
  due_date?: string
  completed_date?: string
  deliverables?: string[]
  client_approved?: boolean
  created_at: string
}

export interface Organization {
  id: string
  name: string
  industry?: string
  size?: string
  website?: string
  primary_contact_id?: string
  total_spend?: number
  customer_since?: string
  created_at: string
}

export interface KnowledgeBase {
  id: string
  question: string
  answer: string
  category?: string
  related_articles?: string[]
  view_count?: number
  helpful_count?: number
  order_index?: number
  created_at: string
}