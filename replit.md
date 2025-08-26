# Overview

This is an Arabic phone lookup application that allows users to search for contact information associated with phone numbers. The application features a modern, gradient-based UI with Arabic language support and includes functionality to search a database of contacts by phone number. The system provides contact details including name, country, and address, with integrated calling and messaging options through WhatsApp and Telegram.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe form validation
- **UI Components**: Radix UI primitives with custom styling using Tailwind CSS and shadcn/ui components
- **Styling**: Tailwind CSS with custom CSS variables for theming, includes Arabic font support (Cairo, Tajawal)
- **Language Support**: Right-to-left (RTL) layout support for Arabic content

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API with JSON responses
- **Request Handling**: Express middleware for JSON parsing, URL encoding, and request logging
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Setup**: Vite integration for hot module replacement in development

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle ORM with TypeScript support for type-safe database operations
- **Schema Management**: Shared schema definitions between client and server
- **Development Storage**: In-memory storage implementation for development with mock data
- **Database Provider**: Neon Database for PostgreSQL hosting
- **Migration**: Drizzle Kit for database schema migrations

## Core Features
- **Phone Lookup**: Search functionality to find contact information by phone number
- **Contact Display**: Comprehensive contact information display including name, country, and address
- **Communication Integration**: Direct integration with phone calling, WhatsApp, and Telegram
- **Form Validation**: Client-side validation using Zod schemas with Arabic error messages
- **Responsive Design**: Mobile-first responsive design with Arabic language considerations

## External Dependencies
- **Database**: Neon Database (@neondatabase/serverless) for PostgreSQL hosting
- **UI Library**: Radix UI components for accessible UI primitives
- **Validation**: Zod for runtime type validation and form validation
- **Styling**: Tailwind CSS for utility-first CSS framework
- **State Management**: TanStack Query for server state and caching
- **Form Management**: React Hook Form for form state management
- **Build Tool**: Vite for fast development and building
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date manipulation utilities