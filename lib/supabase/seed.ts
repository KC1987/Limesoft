import { supabase } from './client'

export async function seedDatabase() {
  try {
    // Seed Services
    const { error: servicesError } = await supabase.from('services').upsert([
      {
        title: 'Web Development',
        slug: 'web-development',
        description: 'Custom websites and web applications built with cutting-edge technology',
        icon: 'Code',
        features: ['React & Next.js', 'Full-stack development', 'E-commerce platforms', 'API integrations'],
        pricing_tiers: {
          starter: { name: 'Starter Website', price: 5000, features: ['5 pages', 'Mobile responsive', 'Basic SEO'] },
          business: { name: 'Business Website', price: 10000, features: ['10+ pages', 'CMS', 'Analytics', 'Contact forms'] },
          enterprise: { name: 'Custom Web App', price: 25000, features: ['Custom functionality', 'Database integration', 'User authentication'] }
        },
        order_index: 1
      },
      {
        title: 'Mobile Development',
        slug: 'mobile-development',
        description: 'Native and cross-platform mobile apps for iOS and Android',
        icon: 'Smartphone',
        features: ['React Native', 'iOS & Android', 'App Store deployment', 'Push notifications'],
        pricing_tiers: {
          starter: { name: 'Simple App', price: 15000, features: ['Basic functionality', 'iOS or Android', 'App store submission'] },
          business: { name: 'Full-featured App', price: 30000, features: ['Both platforms', 'Backend integration', 'Push notifications'] },
          enterprise: { name: 'Complex App', price: 50000, features: ['Advanced features', 'Real-time sync', 'Analytics dashboard'] }
        },
        order_index: 2
      },
      {
        title: 'UI/UX Design',
        slug: 'ui-ux-design',
        description: 'User-centered design that converts visitors into customers',
        icon: 'Palette',
        features: ['User research', 'Wireframing', 'Prototyping', 'Design systems'],
        pricing_tiers: {
          starter: { name: 'Design Refresh', price: 3000, features: ['Homepage redesign', 'Mobile optimization', 'Basic branding'] },
          business: { name: 'Complete Redesign', price: 8000, features: ['Full website design', 'User research', 'Prototyping'] },
          enterprise: { name: 'Design System', price: 15000, features: ['Component library', 'Brand guidelines', 'Multi-platform design'] }
        },
        order_index: 3
      },
      {
        title: 'Digital Strategy',
        slug: 'digital-strategy',
        description: 'SEO, analytics, and performance optimization for maximum impact',
        icon: 'TrendingUp',
        features: ['SEO optimization', 'Analytics setup', 'Performance tuning', 'Conversion optimization'],
        pricing_tiers: {
          starter: { name: 'SEO Audit', price: 1500, features: ['Technical SEO audit', 'Keyword research', 'Recommendations'] },
          business: { name: 'Growth Package', price: 5000, features: ['Ongoing SEO', 'Analytics setup', 'Monthly reporting'] },
          enterprise: { name: 'Full Strategy', price: 10000, features: ['Comprehensive strategy', 'A/B testing', 'Conversion optimization'] }
        },
        order_index: 4
      }
    ])

    if (servicesError) {
      console.error('Error seeding services:', servicesError)
      return
    }

    // Seed Team Members
    const { error: teamError } = await supabase.from('team_members').upsert([
      {
        name: 'Sarah Johnson',
        position: 'Founder & CEO',
        bio: 'Full-stack developer with 10+ years of experience building scalable web applications.',
        avatar_url: '/team/sarah.jpg',
        social_links: {
          linkedin: 'https://linkedin.com/in/sarah-johnson',
          github: 'https://github.com/sarah-johnson',
          twitter: 'https://twitter.com/sarah_codes'
        },
        skills: ['React', 'Node.js', 'Python', 'AWS', 'Leadership'],
        order_index: 1
      },
      {
        name: 'Mike Chen',
        position: 'Lead Developer',
        bio: 'Passionate about creating beautiful, functional user experiences.',
        avatar_url: '/team/mike.jpg',
        social_links: {
          linkedin: 'https://linkedin.com/in/mike-chen',
          github: 'https://github.com/mike-chen'
        },
        skills: ['React', 'TypeScript', 'Next.js', 'GraphQL'],
        order_index: 2
      },
      {
        name: 'Emma Rodriguez',
        position: 'UI/UX Designer',
        bio: 'Designer focused on creating intuitive and accessible digital experiences.',
        avatar_url: '/team/emma.jpg',
        social_links: {
          linkedin: 'https://linkedin.com/in/emma-rodriguez',
          dribbble: 'https://dribbble.com/emma-designs'
        },
        skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
        order_index: 3
      }
    ])

    if (teamError) {
      console.error('Error seeding team members:', teamError)
      return
    }

    // Seed Testimonials
    const { data: testimonials, error: testimonialsError } = await supabase.from('testimonials').upsert([
      {
        client_name: 'David Miller',
        client_position: 'CEO',
        company_name: 'TechCorp',
        content: 'Limesoft transformed our online presence completely. The new website increased our conversions by 300% and the team was incredibly professional throughout the entire process.',
        rating: 5,
        featured: true
      },
      {
        client_name: 'Lisa Zhang',
        client_position: 'Marketing Director',
        company_name: 'HealthApp Inc',
        content: 'Working with Limesoft was a game-changer for our mobile app. They delivered on time, on budget, and exceeded our expectations. Our users love the new interface!',
        rating: 5,
        featured: true
      },
      {
        client_name: 'Robert Johnson',
        client_position: 'Founder',
        company_name: 'FinanceFlow',
        content: 'The dashboard they built for us has revolutionized how we handle financial data. The real-time analytics and intuitive design have made our decision-making 40% faster.',
        rating: 5,
        featured: true
      }
    ]).select()

    if (testimonialsError) {
      console.error('Error seeding testimonials:', testimonialsError)
      return
    }

    // Seed Projects
    const { error: projectsError } = await supabase.from('projects').upsert([
      {
        title: 'TechCorp E-commerce Platform',
        slug: 'techcorp-ecommerce',
        description: 'Complete e-commerce solution with custom checkout, inventory management, and analytics dashboard',
        client_name: 'TechCorp',
        industry: 'Technology',
        services: ['Web Development', 'UI/UX Design', 'Digital Strategy'],
        technologies: ['Next.js', 'Stripe', 'Supabase', 'Tailwind CSS'],
        featured_image: '/projects/techcorp.jpg',
        case_study_content: {
          challenge: 'TechCorp needed a modern e-commerce platform to replace their outdated system',
          solution: 'Built a custom Next.js application with Stripe integration and real-time inventory',
          outcome: '300% increase in online sales and 50% reduction in cart abandonment'
        },
        results_metrics: {
          sales_increase: '300%',
          conversion_rate: '8.5%',
          page_load_time: '1.2s'
        },
        testimonial_id: testimonials?.[0]?.id,
        live_url: 'https://techcorp-demo.com',
        completion_date: '2023-08-15',
        featured: true
      },
      {
        title: 'HealthApp Mobile Platform',
        slug: 'healthapp-mobile',
        description: 'React Native app for health tracking with real-time data sync and personalized recommendations',
        client_name: 'HealthApp Inc',
        industry: 'Healthcare',
        services: ['Mobile Development', 'UI/UX Design'],
        technologies: ['React Native', 'Firebase', 'Node.js', 'MongoDB'],
        featured_image: '/projects/healthapp.jpg',
        case_study_content: {
          challenge: 'Creating an intuitive health tracking app that syncs across devices',
          solution: 'Developed a React Native app with real-time sync and push notifications',
          outcome: '50,000+ active users and 4.8 App Store rating'
        },
        results_metrics: {
          active_users: '50000+',
          app_store_rating: '4.8',
          retention_rate: '75%'
        },
        testimonial_id: testimonials?.[1]?.id,
        completion_date: '2023-09-30',
        featured: true
      },
      {
        title: 'FinanceFlow SaaS Dashboard',
        slug: 'financeflow-dashboard',
        description: 'Complex financial dashboard with real-time data visualization and reporting tools',
        client_name: 'FinanceFlow',
        industry: 'Financial Services',
        services: ['Web Development', 'UI/UX Design'],
        technologies: ['React', 'D3.js', 'Python', 'PostgreSQL'],
        featured_image: '/projects/financeflow.jpg',
        case_study_content: {
          challenge: 'Building a comprehensive financial analytics platform',
          solution: 'Created an interactive dashboard with real-time data visualization',
          outcome: '40% faster decision making and improved user satisfaction'
        },
        results_metrics: {
          decision_speed: '40% faster',
          user_satisfaction: '95%',
          data_processing: '10x faster'
        },
        testimonial_id: testimonials?.[2]?.id,
        completion_date: '2023-10-20',
        featured: true
      }
    ])

    if (projectsError) {
      console.error('Error seeding projects:', projectsError)
      return
    }

    // Seed Knowledge Base / FAQ
    const { error: kbError } = await supabase.from('knowledge_base').upsert([
      {
        question: 'How long does a typical web development project take?',
        answer: 'Project timelines vary based on complexity. A simple website takes 4-6 weeks, while a custom web application can take 12-16 weeks. We provide detailed timelines during the proposal phase.',
        category: 'General',
        order_index: 1
      },
      {
        question: 'Do you provide ongoing maintenance and support?',
        answer: 'Yes! We offer comprehensive maintenance packages that include security updates, performance monitoring, bug fixes, and content updates. Our support team is available via email and phone.',
        category: 'Support',
        order_index: 2
      },
      {
        question: 'What technologies do you specialize in?',
        answer: 'We specialize in modern web technologies including React, Next.js, Node.js, Python, and cloud platforms like AWS and Vercel. For mobile development, we use React Native and native iOS/Android development.',
        category: 'Technical',
        order_index: 3
      },
      {
        question: 'How do you handle project communication?',
        answer: 'We use a combination of regular video calls, project management tools, and a dedicated client portal where you can track progress, approve deliverables, and communicate with the team.',
        category: 'Process',
        order_index: 4
      }
    ])

    if (kbError) {
      console.error('Error seeding knowledge base:', kbError)
      return
    }

    console.log('Database seeded successfully!')

  } catch (error) {
    console.error('Error seeding database:', error)
  }
}