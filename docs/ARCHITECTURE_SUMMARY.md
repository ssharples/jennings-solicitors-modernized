# Jennings Solicitors - Architecture Summary

## Overview
Modern Next.js 14+ website architecture designed for performance, accessibility, and maintainability.

## Key Technologies
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript 5+ (strict mode)
- **UI**: shadcn/ui + Tailwind CSS
- **Forms**: React Hook Form + Zod
- **Deployment**: Vercel

## Core Architecture Decisions

### 1. Next.js App Router
- Server Components by default
- Better SEO and performance
- Automatic code splitting
- Built-in loading/error states

### 2. Component Strategy
- **Server Components**: Default for static content
- **Client Components**: Only for interactivity (forms, navigation)
- **shadcn/ui**: Accessible, customizable components
- **Composition**: Compound component patterns

### 3. Performance Targets
- LCP < 2.5s
- FID < 100ms
- CLS < 0.1
- Lighthouse score > 90

### 4. Accessibility
- WCAG 2.1 Level AA compliance
- Semantic HTML
- Keyboard navigation
- Screen reader support
- Color contrast compliance

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (marketing)/       # Public pages
│   ├── (legal)/          # Client portal
│   └── api/              # API routes
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Header, Footer, Nav
│   ├── sections/         # Page sections
│   ├── features/         # Feature components
│   └── shared/           # Reusable components
├── lib/                  # Utilities, validation
├── types/                # TypeScript types
├── data/                 # Static data
└── styles/              # Global styles
```

## Key Routes

### Static Pages
- `/` - Homepage
- `/about` - About the firm
- `/about/team` - Team directory
- `/services` - Services overview
- `/contact` - Contact page

### Dynamic Pages (ISR)
- `/services/[slug]` - Individual services
- `/resources/blog/[slug]` - Blog posts
- `/resources/guides/[slug]` - Legal guides

### API Endpoints
- `POST /api/contact` - Contact form
- `POST /api/consultation` - Book consultation
- `POST /api/newsletter` - Newsletter signup

## Data Models

### Service
- Complete service information
- Process steps, FAQs
- Related services
- SEO metadata

### Team Member
- Profile information
- Qualifications, specializations
- Contact details
- Department assignments

### Contact Submission
- Form data with validation
- Service interest tracking
- Urgency levels
- Consent management

## SEO Strategy

1. **Metadata**: Dynamic per-page configuration
2. **Structured Data**: Schema.org markup for legal services
3. **Sitemap**: Automated generation
4. **Canonical URLs**: Proper URL configuration
5. **Performance**: Fast loading for better rankings

## Security

- CSRF protection
- Rate limiting
- Input validation (Zod)
- Content Security Policy
- Environment variable management

## Testing

- **Unit**: Jest + React Testing Library
- **Integration**: Component interactions
- **E2E**: Playwright
- **Accessibility**: Axe automated testing

## Deployment

- **Platform**: Vercel (recommended)
- **Region**: London (lhr1)
- **CI/CD**: GitHub Actions
- **Monitoring**: Vercel Analytics + Sentry

## Migration Timeline

1. **Week 1**: Foundation setup
2. **Week 2**: Static pages
3. **Week 3**: Dynamic content
4. **Week 4**: Optimization
5. **Week 5**: Launch

## Success Metrics

- Lighthouse score > 90
- WCAG 2.1 AA compliance
- Page load < 2 seconds
- Zero critical accessibility violations
- Increased contact form submissions

## Team Handoff

All architecture decisions are documented in:
- `/docs/ARCHITECTURE.md` - Full technical specification
- `/docs/ARCHITECTURE_SUMMARY.md` - This quick reference
- Memory storage with keys:
  - `architecture/decisions` - ADRs and key decisions
  - `architecture/components` - Component hierarchy
  - `architecture/data_models` - Type definitions

## Next Steps

1. Content Extractor completes data extraction
2. Developer Agent begins implementation
3. Designer Agent creates visual design system
4. Tester Agent sets up testing framework

---

**Architecture Version**: 1.0
**Last Updated**: 2025-10-16
**Architect**: System Architecture Designer Agent
