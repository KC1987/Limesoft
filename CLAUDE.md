# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Development Commands

- `npm run dev --turbopack`: Start development server with Turbopack for faster builds
- `npm run build`: Create production build
- `npm run start`: Start production server
- `npm run lint`: Run ESLint for code quality checks

## Architecture Overview

This is a Next.js 15 application using the App Router pattern with TypeScript and Tailwind CSS v4. Key architectural details:

- **App Router Structure**: Uses the `/app` directory with `layout.tsx` and `page.tsx` files
- **Font Loading**: Configured with Geist Sans and Geist Mono fonts via `next/font/google`
- **Styling**: Uses Tailwind CSS v4 with PostCSS configuration
- **TypeScript**: Strict mode enabled with path mapping (`@/*` points to root)
- **Dependencies**: Includes Claude Code integration (`@anthropic-ai/claude-code`)

## Project Structure

- `app/`: Main application code using App Router
  - `layout.tsx`: Root layout with font configuration and metadata
  - `page.tsx`: Home page component
  - `globals.css`: Global Tailwind styles
- `public/`: Static assets (SVG icons, images)
- `next.config.ts`: Next.js configuration (currently minimal)
- `tsconfig.json`: TypeScript configuration with strict mode and path aliases

## Project Accomplishments Summary

This project has been developed into a comprehensive web development agency website with the following completed features:

### Design System & Branding
- **Color Scheme**: Implemented white and lime green brand colors (#32D74B primary, #00E676 secondary, #76FF03 accent)
- **Typography**: Geist Sans and Geist Mono fonts with proper display optimization
- **Components**: Reusable UI components using Class Variance Authority (CVA)
- **Animations**: Framer Motion integration for micro-interactions and scroll animations
- **Responsive Design**: Mobile-first approach with full responsive coverage

### Core Website Structure
- **Homepage**: Complete with hero section, services overview, featured portfolio, and animated backgrounds
- **Navigation**: Fixed header with mega menu, mobile menu, and solid white background
- **Layout**: Root layout with error boundaries and font configuration

### Portfolio System
- **Main Portfolio Page** (`/work`): 
  - Hero section with animated background and category filters
  - Portfolio statistics with animated counters (45+ projects, 32+ clients, 98% success rate)
  - Advanced filtering by category and industry
  - Grid layout showcasing 6 sample projects
- **Individual Case Studies** (`/work/[slug]`):
  - Dynamic routing for each project with SEO optimization
  - Detailed project information (timeline, team size, technologies, services)
  - Challenge/Solution/Outcome timeline with visual icons
  - Results metrics dashboard with performance indicators
  - Client testimonials with 5-star ratings
  - Project navigation with previous/next functionality
- **Client Testimonials**: Integrated testimonials section with ratings and project context

### Database Integration (Supabase)
- **Schema**: Complete database schema with 12+ tables including projects, testimonials, team members, blog posts, services, and analytics
- **Types**: TypeScript interfaces for all database entities
- **Queries**: Pre-built query functions for common operations
- **Seed Data**: Sample data script with realistic project information
- **Row Level Security**: Configured RLS policies for public content access

### Technical Implementation
- **Dependencies**: Added Framer Motion, Supabase client, Radix UI, and other essential packages
- **Error Handling**: Error boundary component for graceful error management
- **Performance**: Optimized package imports and image domains in Next.js config
- **Development Tools**: Enhanced development experience with proper tooling setup

### Sample Projects Created
1. **TechCorp E-commerce Platform** - 300% sales increase, Next.js/Stripe integration
2. **HealthApp Mobile Platform** - 50k+ users, React Native health tracking app
3. **FinanceFlow SaaS Dashboard** - 40% faster decisions, real-time financial data visualization
4. **RetailMax POS System** - 60% faster checkout, modern retail solution
5. **EduTech Learning Platform** - 85% completion rate, interactive learning system
6. **Foodie Delivery App** - 25k+ orders, Flutter food delivery platform

### Complete Website Pages & Features
- ✅ **Homepage** (`/`): Hero, services overview, featured portfolio with animations
- ✅ **Portfolio** (`/work`): Advanced filtering, case studies, project navigation
- ✅ **Contact** (`/contact`): Contact form, hero, info sections, global availability focus
- ✅ **Services** (`/services`): Detailed service offerings, pricing tiers, development process
- ✅ **About** (`/about`): Minimalistic design, mission, values, simple CTA
- ✅ **Privacy Policy** (`/privacy`): Comprehensive legal content with navigation
- ✅ **Terms of Service** (`/terms`): Complete terms with sticky navigation
- ✅ **Site-wide Navigation & Footer**: Consistent across all pages with proper links

### Layout & Navigation System
- ✅ **Root Layout**: Navigation and footer added to main layout for site-wide consistency
- ✅ **Navigation**: Fixed header with mega menu, mobile responsiveness
- ✅ **Footer**: Complete with service links, company pages, legal pages, contact info
- ✅ **Responsive Design**: Mobile-first approach across all pages and components

### Content & Features Implemented
- ✅ **Contact System**: Professional contact form with validation, multiple contact methods
- ✅ **Service Offerings**: 4 main services (Web Dev, Mobile, E-commerce, Consulting) with pricing
- ✅ **Development Process**: 7-step process visualization with methodology principles
- ✅ **Legal Compliance**: Privacy policy and terms of service with proper legal structure
- ✅ **Global Remote Focus**: Removed specific location references, emphasizing worldwide availability
- ✅ **Professional Branding**: White and lime green theme consistently applied

### Technical Architecture Complete
- ✅ **Database schema and integration ready**
- ✅ **Error handling and performance optimizations in place**
- ✅ **Site-wide layout system with navigation and footer**
- ✅ **Responsive design across all components**
- ✅ **SEO optimization with proper metadata for all pages**

### Current Status: Production Ready
The website is now a complete, professional web development agency site with:
- 7 fully functional pages with consistent design
- Comprehensive service offerings and pricing information
- Professional contact and legal pages
- Portfolio system with case studies
- Global remote work positioning
- Mobile-responsive design throughout

### Disabled/Removed Features
- ❌ **Blog page**: Removed from navigation (can be re-enabled later if needed)

### Ready for Launch
The site is production-ready with all essential pages, professional design, legal compliance, and comprehensive service information. Additional features like blog, FAQ, or admin dashboard can be added as needed.

## Development Notes

- The app uses React 19 with Next.js 15 and Tailwind CSS v4
- Development server runs on http://localhost:3000
- Turbopack is enabled for faster development builds
- The codebase follows standard Next.js App Router conventions
- Database seed script available: Run the seed function to populate Supabase with sample data
- All components use the white/lime green design system consistently