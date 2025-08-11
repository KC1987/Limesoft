import { supabase } from './client'

// Projects/Portfolio queries
export const getProjects = async (featured?: boolean) => {
  let query = supabase.from('projects').select(`
    *,
    testimonials (
      client_name,
      content,
      rating,
      company_name
    )
  `)
  
  if (featured) {
    query = query.eq('featured', true)
  }
  
  return query.order('completion_date', { ascending: false })
}

export const getProjectBySlug = async (slug: string) => {
  return supabase
    .from('projects')
    .select(`
      *,
      testimonials (
        client_name,
        content,
        rating,
        company_name,
        client_position
      )
    `)
    .eq('slug', slug)
    .single()
}

// Testimonials queries
export const getTestimonials = async (featured?: boolean) => {
  let query = supabase.from('testimonials').select('*')
  
  if (featured) {
    query = query.eq('featured', true)
  }
  
  return query.order('created_at', { ascending: false })
}

// Blog queries
export const getBlogPosts = async (limit?: number) => {
  let query = supabase
    .from('blog_posts')
    .select(`
      *,
      author:team_members(name, avatar_url)
    `)
    .eq('status', 'published')
    .order('published_at', { ascending: false })
  
  if (limit) {
    query = query.limit(limit)
  }
  
  return query
}

export const getBlogPostBySlug = async (slug: string) => {
  return supabase
    .from('blog_posts')
    .select(`
      *,
      author:team_members(name, avatar_url, position)
    `)
    .eq('slug', slug)
    .eq('status', 'published')
    .single()
}

// Team queries
export const getTeamMembers = async () => {
  return supabase
    .from('team_members')
    .select('*')
    .order('order_index', { ascending: true })
}

// Services queries
export const getServices = async () => {
  return supabase
    .from('services')
    .select('*')
    .order('order_index', { ascending: true })
}

// Contact form submission
export const submitContactForm = async (data: {
  name: string
  email: string
  company?: string
  project_type?: string
  budget_range?: string
  timeline?: string
  message: string
}) => {
  return supabase
    .from('contact_submissions')
    .insert([data])
}

// Analytics
export const trackAnalyticsEvent = async (data: {
  event_type: string
  page_url: string
  user_session_id?: string
  metadata?: Record<string, any>
}) => {
  return supabase
    .from('analytics_events')
    .insert([data])
}

// Knowledge base
export const getKnowledgeBase = async (category?: string) => {
  let query = supabase.from('knowledge_base').select('*')
  
  if (category) {
    query = query.eq('category', category)
  }
  
  return query.order('order_index', { ascending: true })
}