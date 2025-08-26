# Overview

This is a full-stack accounting services website for Smart Cons, a Romanian accounting firm based in Cluj-Napoca. The application is built with React (frontend) and Express.js (backend), designed to provide information about accounting services and allow potential clients to submit contact requests. The site features a blog system for accounting-related content and is optimized for SEO performance with Romanian language content targeting accounting keywords.

## Recent Changes (August 2025)

- **Vercel Deployment Ready**: Adapted the full-stack application for Vercel deployment while maintaining local development environment
  - Refactored server/index.ts for serverless compatibility (exports app without listen() for Vercel)
  - Modified Helmet security headers for Vercel production (disabled COOP/COEP on Vercel)
  - Created vercel.json configuration with proper routing for API and static files
  - Added api/index.ts as serverless function entry point
  - Updated build process to output to dist/public for Vercel static file serving
- **Tax Calculator Fixes**: Updated formulas to match 2025 Romanian tax regulations with correct calculations for SRL Micro 1%, SRL Micro 3%, SRL Profit, and PFA regimes
- **ANPC Compliance**: Replaced placeholder badges with official ANPC SAL/SOL images from government sources
- **Footer Updates**: Changed footer tagline to English "What you don't see is what makes it fast. Engineered by Blind."
- **Performance Optimization**: Maintained 100/100 PageSpeed scores throughout all updates

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Validation**: Zod for runtime type validation
- **API Design**: RESTful API with endpoints for contact form submission and blog post retrieval
- **Development Setup**: Hot reload with Vite middleware integration

## Data Storage Solutions
- **Database**: PostgreSQL (configured for Neon Database)
- **Schema**: Two main tables - contact_requests and blog_posts
- **Migration System**: Drizzle Kit for database migrations
- **Development Fallback**: In-memory storage implementation for development/testing

## Key Design Patterns
- **Component Structure**: Organized into pages, components, and UI primitives
- **Type Safety**: Full TypeScript implementation with shared schema between client/server
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **SEO Optimization**: Meta tags, Open Graph, and semantic HTML structure
- **Accessibility**: ARIA roles and keyboard navigation support

## Content Management
- **Blog System**: Backend API for blog post management with slug-based routing
- **Static Content**: Hardcoded testimonials and service information
- **Multi-language**: Romanian language content with accounting-specific terminology

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database query builder and migration tool

## UI and Styling
- **Radix UI**: Accessible component primitives for complex UI components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **shadcn/ui**: Pre-built component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography

## Development and Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking
- **Vercel Platform**: Serverless deployment platform with @vercel/node runtime
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment integration with runtime error overlay

## Deployment Architecture
- **Local Development**: Full Vite dev server with HMR, Express server listening on port 5000
- **Vercel Production**: 
  - Static files served from dist/public/ directory
  - API routes handled by serverless functions via api/index.ts
  - Express app exported without server.listen() for serverless compatibility
  - Security headers adapted for Vercel (COOP/COEP disabled in production)

## Form and Communication
- **EmailJS**: Client-side email service for contact form submissions
- **React Hook Form**: Form state management and validation
- **TanStack Query**: Data fetching and caching for API requests

## External Assets
- **Google Fonts**: Inter font family for typography
- **Unsplash**: Stock photography for blog post images and hero sections

## Romanian Accounting Focus
- **Keywords**: Optimized for Romanian accounting terms like "contabilitate Cluj-Napoca", "contabilitate PFA", "fonduri europene"
- **Content Structure**: Tailored for Romanian accounting regulations and business needs
- **Local SEO**: Targeting Cluj-Napoca and surrounding areas for local accounting services