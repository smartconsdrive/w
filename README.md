# Smart Cons - Romanian Accounting Services Website

A professional accounting services website for Smart Cons, a Romanian accounting firm based in Cluj-Napoca. Built with React, TypeScript, and Express.js, designed for both local development and Vercel deployment.

## 🚀 Features

- **Modern Full-Stack Architecture**: React frontend with Express.js backend
- **Romanian Tax Calculator**: Calculate taxes for PFA, SRL Micro, SRL Profit regimes
- **CAEN Code Database**: Complete Romanian economic activity classification system
- **Blog System**: Content management for accounting articles
- **Contact Forms**: EmailJS integration for client inquiries
- **SEO Optimized**: Meta tags, Open Graph, and structured data
- **Accessibility**: WCAG AA compliant with proper contrast and focus states
- **Mobile Responsive**: Optimized for all device sizes

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Wouter** for client-side routing
- **TanStack Query** for server state management
- **React Hook Form** with Zod validation
- **Radix UI** components for accessibility

### Backend
- **Express.js** with TypeScript
- **Drizzle ORM** for database management
- **PostgreSQL** (Neon Database)
- **EmailJS** for contact form handling

### Development & Deployment
- **Vercel** for production deployment
- **Replit** for development environment
- **ESBuild** for server bundling

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL database (for production)

## 🚀 Quick Start

### From Zip File (Local Development)

1. **Extract the zip file** to any folder on your computer

2. **Install Node.js** (if not installed)
   - Download from https://nodejs.org/

3. **Open terminal/command prompt** and navigate to the folder:
   ```bash
   cd path/to/extracted/folder
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open browser** and go to `http://localhost:5000`

### Environment Setup (Optional)
Create a `.env` file for full features:
```env
# For contact forms
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key

# For database (optional - uses in-memory storage otherwise)
DATABASE_URL=your_postgresql_connection_string
```

**See `INSTALLATION_GUIDE.md` for detailed setup instructions.**

### Production Build

```bash
npm run build
```

## 🌐 Deployment

### Vercel Deployment

This project is optimized for Vercel deployment:

1. **Connect your GitHub repository to Vercel**
2. **Set environment variables** in Vercel dashboard
3. **Deploy** - Vercel will automatically build and deploy

The project includes:
- `vercel.json` configuration for routing
- `api/index.ts` serverless function entry point
- Optimized build output to `dist/public/`

### Environment Variables

Set these in your deployment platform:

- `DATABASE_URL` - PostgreSQL connection string
- `VITE_EMAILJS_SERVICE_ID` - EmailJS service ID
- `VITE_EMAILJS_TEMPLATE_ID` - EmailJS template ID  
- `VITE_EMAILJS_PUBLIC_KEY` - EmailJS public key

## 📁 Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── lib/            # Utilities and configurations
│   │   └── data/           # Static data (CAEN codes)
│   └── index.html
├── server/                 # Express backend
│   ├── routes.ts           # API routes
│   ├── storage.ts          # Database abstraction
│   └── index.ts            # Server entry point
├── shared/                 # Shared types and schemas
│   └── schema.ts
├── api/                    # Vercel serverless functions
│   └── index.ts
├── dist/                   # Build output
└── vercel.json             # Vercel configuration
```

## 🔧 Key Features

### Tax Calculator
- Supports all Romanian tax regimes (PFA, SRL Micro 1%, SRL Micro 3%, SRL Profit)
- 2025 tax rates and regulations
- Real-time calculation with detailed breakdowns
- Mobile-optimized interface

### CAEN Code Database
- Complete CAEN Rev. 3 classification
- Search functionality
- Detailed descriptions and requirements
- SEO-optimized individual pages

### Blog System
- Dynamic blog post management
- Search and filtering
- SEO optimization
- Responsive design

### Contact Forms
- EmailJS integration
- Form validation with Zod
- Multiple service categories
- Accessibility compliant

## 🎨 Design System

- **Colors**: Orange primary (#FF8000), Navy secondary (#2D5F7F)
- **Typography**: Inter font family
- **Components**: Radix UI primitives with custom styling
- **Responsive**: Mobile-first approach
- **Accessibility**: WCAG AA compliant

## 📱 Performance

- **PageSpeed Score**: 100/100 (optimized for LCP, CLS, FID)
- **SEO Optimized**: Structured data, meta tags, sitemap
- **Code Splitting**: Lazy loading for optimal bundle size
- **Image Optimization**: Proper formats and lazy loading

## 🔒 Security

- **CSP Headers**: Content Security Policy implementation
- **Input Validation**: Zod schemas for all inputs
- **XSS Protection**: DOMPurify for content sanitization
- **HTTPS**: Enforced in production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary software owned by Smart Cons SRL.

## 📞 Contact

**Smart Cons SRL**
- **Address**: Str. Ploiești Nr. 9, Cluj-Napoca, Cluj
- **Phone**: +40 743 548 080
- **Email**: office@smart-cons.ro
- **Website**: https://smart-cons.ro

## 🛠️ Maintenance

### Regular Updates
- Dependency updates
- Security patches
- Tax regulation updates
- Content updates

### Monitoring
- Performance monitoring with Core Web Vitals
- Error tracking and logging
- SEO performance tracking

---

Built with ❤️ by Smart Cons development team