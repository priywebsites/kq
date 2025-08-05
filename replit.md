# Overview

This is a luxury barbershop website for "Kings & Queens Exquisite Cuts" built as a modern, premium showcase site. The application features a React frontend with Express backend, designed to provide an ultra-premium user experience with extensive animations, gradient backgrounds, and a sophisticated black/white/gray color scheme with modern blue accents. The site includes business information, services, reviews, gallery, and contact details with real-time business hours tracking.

## Deployment Configuration

The project is configured for Replit Autoscale deployment:
- **Platform:** Replit Autoscale
- **Run Command:** `npm run start`
- **Dev Command:** `npm run dev`
- **Build Command:** `npm run build`
- **Deployment Target:** `autoscale`
- **Auto-scaling:** Enabled with traffic-based scaling
- **CDN:** Global edge deployment for static assets

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool and development server.

**Styling**: Tailwind CSS with a custom dark theme configuration featuring premium color variables. The design system emphasizes black, white, and gray tones with royal blue (#3B82F6) and electric blue accents.

**UI Components**: Comprehensive component library using Radix UI primitives with shadcn/ui styling patterns. Components are organized in a structured hierarchy with consistent theming.

**Animations**: Framer Motion integration for sophisticated animations including:
- Page transitions and scroll-triggered animations
- Floating elements and hover effects
- Staggered animations for content sections
- Real-time business status indicators

**Routing**: Wouter for lightweight client-side routing with a simple single-page application structure.

**State Management**: TanStack React Query for server state management with custom query client configuration.

## Backend Architecture

**Server Framework**: Express.js with TypeScript, configured for both development and production environments.

**Development Setup**: Vite integration for hot module replacement and development middleware, with custom logging and error handling.

**Storage Interface**: Abstracted storage layer with in-memory implementation for user management. The interface is designed to be easily swappable with database implementations.

**Route Structure**: Modular route registration system with API endpoints prefixed under `/api`.

## Data Storage Solutions

**Database**: PostgreSQL configured through Drizzle ORM with connection to Neon serverless database.

**Schema Management**: Drizzle Kit for database migrations and schema management, with schemas defined in shared TypeScript files.

**ORM**: Drizzle ORM with Zod integration for type-safe database operations and validation.

**Session Storage**: PostgreSQL session store using connect-pg-simple for session persistence.

## Authentication and Authorization

**User Management**: Basic user schema with username/password authentication setup.

**Session Handling**: Express session management with PostgreSQL backing store.

**Type Safety**: Zod schemas for request validation and type inference.

## External Dependencies

**UI Framework**: Radix UI for accessible, unstyled components with custom styling.

**Animation Library**: Framer Motion for advanced animations and transitions.

**Icons**: Lucide React for primary icons, React Icons for social media icons.

**Date Handling**: date-fns for business hours calculations and time zone management.

**Form Management**: React Hook Form with Hookform Resolvers for form validation.

**Carousel Components**: Embla Carousel for image galleries and content sliders.

**Development Tools**: 
- TSX for TypeScript execution in development
- ESBuild for production builds
- Replit-specific plugins for development environment integration

**Deployment Tools**:
- Replit Autoscale configuration for traffic-based scaling
- Express.js server with production optimizations
- Static build optimization with Vite
- Environment variable management for production
- Cycles-based pricing with efficient resource usage

**Styling Utilities**:
- Class Variance Authority for component variant management
- clsx and tailwind-merge for conditional styling
- PostCSS with Autoprefixer for CSS processing