# Vercel Deployment Guide

## Summary
This project has been successfully adapted for deployment on Vercel while maintaining the local development environment. The changes enable:

1. Serverless API functions for `/api/*` routes
2. Static file serving for the React frontend
3. SPA fallback routing for client-side navigation
4. Production-optimized security headers

## Changes Made

### 1. Server Refactoring (`server/index.ts`)
- Added environment detection for Vercel (`process.env.VERCEL`)
- Conditional server.listen() - only runs in development or non-Vercel production
- Modified Helmet security headers for Vercel compatibility:
  - Disabled `crossOriginOpenerPolicy` and `crossOriginEmbedderPolicy` in Vercel production
  - Maintained CSP for fonts, images, and scripts
- Export Express app as default export for serverless functions

### 2. Vercel Configuration (`vercel.json`)
- Configured `/api/*` routes to use serverless functions via `api/index.ts`
- Set up static file serving from `dist/public/`
- Added SPA fallback routing to `index.html`
- Configured Vercel Node.js runtime

### 3. Serverless Function Entry Point (`api/index.ts`)
- Created Vercel-compatible handler that wraps the Express app
- Imports the main Express application
- Uses VercelRequest/VercelResponse types

### 4. Build Configuration
- Maintained Vite build output to `dist/public/`
- Added client package.json for Vercel build process
- Updated .gitignore to include `.vercel` directory

### 5. Dependencies
- Added `@vercel/node` for serverless function support

## Local Development
No changes to local development workflow:
```bash
npm run dev  # Starts dev server on port 5000 with HMR
```

## Vercel Deployment
1. Connect repository to Vercel
2. Vercel will automatically detect and run the build process
3. API routes (`/api/*`) will be handled by serverless functions
4. Static files and client routing will be served from `dist/public/`

## Testing
- ✅ Local development environment works unchanged
- ✅ API endpoints respond correctly (`/api/blog`, `/api/contact`)
- ✅ Build process creates `dist/public/` with all assets
- ✅ Express app exports properly for serverless deployment

## Key Architectural Benefits
- Zero-config deployment on Vercel
- Automatic scaling for API functions
- Fast global CDN for static assets
- Maintains full local development experience
- Production-ready security headers