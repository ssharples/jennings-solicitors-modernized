# Jennings Solicitors - Next.js Application Architecture

## Architecture Overview

This document outlines the technical architecture for the Jennings Solicitors website modernization using Next.js 14+ with App Router, shadcn/ui components, and TypeScript.

## Technology Stack

### Core Technologies
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript 5+
- **UI Library**: shadcn/ui (Radix UI primitives)
- **Styling**: Tailwind CSS 3+
- **State Management**: React Context + Server Components
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended) or AWS

### Key Dependencies
```json
{
  "next": "^14.0.0",
  "react": "^18.2.0",
  "typescript": "^5.0.0",
  "tailwindcss": "^3.4.0",
  "shadcn/ui": "latest",
  "zod": "^3.22.0",
  "react-hook-form": "^7.48.0",
  "lucide-react": "^0.292.0"
}
```

## Architecture Decision Records (ADRs)

### ADR-001: Next.js 14 App Router
**Decision**: Use Next.js 14+ with App Router instead of Pages Router

**Rationale**:
- Server Components by default (better performance)
- Improved data fetching patterns
- Better SEO with automatic metadata handling
- Nested layouts for consistent UI structure
- Built-in loading and error states

**Trade-offs**:
- Learning curve for new patterns
- Some third-party libraries may need updates
- More opinionated file structure

### ADR-002: shadcn/ui Component Library
**Decision**: Use shadcn/ui instead of Material-UI or Chakra UI

**Rationale**:
- Copy-paste components (full control)
- Built on Radix UI (accessibility-first)
- Tailwind CSS integration
- No runtime overhead
- Easy customization
- Professional, legal-appropriate aesthetic

**Trade-offs**:
- Manual component updates
- Requires Tailwind knowledge
- No pre-built complex components

### ADR-003: TypeScript Strict Mode
**Decision**: Enable TypeScript strict mode

**Rationale**:
- Catch errors at compile time
- Better IDE support
- Self-documenting code
- Easier refactoring
- Industry best practice for enterprise apps

### ADR-004: Server Components First
**Decision**: Use Server Components by default, Client Components only when necessary

**Rationale**:
- Better performance (less JavaScript shipped)
- Improved SEO
- Reduced bundle size
- Better Core Web Vitals scores
- Lower hosting costs

**Client Components needed for**:
- Interactive forms
- Navigation interactions
- Client-side state management
- Browser APIs usage

### ADR-005: Accessibility (WCAG 2.1 AA)
**Decision**: Target WCAG 2.1 Level AA compliance

**Rationale**:
- Legal requirement in many jurisdictions
- Professional responsibility for law firm
- Better user experience for all
- SEO benefits
- Brand reputation

**Implementation**:
- Semantic HTML
- ARIA attributes where needed
- Keyboard navigation support
- Screen reader testing
- Color contrast compliance
- Focus management

## Application Structure

```
jenningssolicitors/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── (marketing)/             # Route group for public pages
│   │   │   ├── layout.tsx           # Marketing layout with header/footer
│   │   │   ├── page.tsx             # Homepage
│   │   │   ├── about/
│   │   │   │   ├── page.tsx         # About page
│   │   │   │   ├── team/
│   │   │   │   │   └── page.tsx     # Team directory
│   │   │   │   └── history/
│   │   │   │       └── page.tsx     # Firm history
│   │   │   ├── services/
│   │   │   │   ├── page.tsx         # Services overview
│   │   │   │   ├── [slug]/
│   │   │   │   │   └── page.tsx     # Individual service pages
│   │   │   │   ├── personal-injury/
│   │   │   │   ├── family-law/
│   │   │   │   ├── employment-law/
│   │   │   │   ├── property-conveyancing/
│   │   │   │   └── wills-probate/
│   │   │   ├── contact/
│   │   │   │   └── page.tsx         # Contact page
│   │   │   └── resources/
│   │   │       ├── page.tsx         # Resources hub
│   │   │       ├── blog/
│   │   │       └── guides/
│   │   ├── (legal)/                 # Route group for legal tools
│   │   │   ├── client-portal/
│   │   │   └── case-tracker/
│   │   ├── api/                     # API routes
│   │   │   ├── contact/
│   │   │   │   └── route.ts
│   │   │   ├── newsletter/
│   │   │   │   └── route.ts
│   │   │   └── consultation/
│   │   │       └── route.ts
│   │   ├── layout.tsx               # Root layout
│   │   ├── globals.css              # Global styles
│   │   ├── error.tsx                # Error boundary
│   │   ├── loading.tsx              # Loading state
│   │   └── not-found.tsx            # 404 page
│   ├── components/
│   │   ├── ui/                      # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── navigation-menu.tsx
│   │   │   ├── sheet.tsx
│   │   │   └── ...
│   │   ├── layout/                  # Layout components
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── navigation.tsx
│   │   │   └── mobile-nav.tsx
│   │   ├── sections/                # Page sections
│   │   │   ├── hero.tsx
│   │   │   ├── services-grid.tsx
│   │   │   ├── team-showcase.tsx
│   │   │   ├── testimonials.tsx
│   │   │   ├── cta-section.tsx
│   │   │   └── contact-form.tsx
│   │   ├── features/                # Feature-specific components
│   │   │   ├── service-card.tsx
│   │   │   ├── team-member-card.tsx
│   │   │   ├── case-study-card.tsx
│   │   │   └── resource-card.tsx
│   │   └── shared/                  # Shared components
│   │       ├── page-header.tsx
│   │       ├── breadcrumbs.tsx
│   │       ├── seo-head.tsx
│   │       └── schema-markup.tsx
│   ├── lib/
│   │   ├── utils.ts                 # Utility functions
│   │   ├── validations.ts           # Zod schemas
│   │   ├── constants.ts             # App constants
│   │   ├── seo.ts                   # SEO utilities
│   │   └── analytics.ts             # Analytics setup
│   ├── types/
│   │   ├── index.ts                 # Type exports
│   │   ├── service.ts
│   │   ├── team.ts
│   │   ├── case-study.ts
│   │   └── content.ts
│   ├── data/                        # Static data
│   │   ├── services.ts
│   │   ├── team-members.ts
│   │   ├── testimonials.ts
│   │   └── navigation.ts
│   └── styles/
│       └── theme.css                # Custom theme variables
├── public/
│   ├── images/
│   │   ├── team/
│   │   ├── services/
│   │   └── brand/
│   ├── fonts/
│   └── icons/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── COMPONENT_GUIDE.md
│   └── DEPLOYMENT.md
├── .github/
│   └── workflows/
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Component Architecture

### Component Hierarchy

```
App
├── RootLayout (app/layout.tsx)
│   ├── ThemeProvider
│   ├── AnalyticsProvider
│   └── ToastProvider
│
└── MarketingLayout (app/(marketing)/layout.tsx)
    ├── Header
    │   ├── Logo
    │   ├── Navigation
    │   │   └── NavigationMenu (shadcn/ui)
    │   ├── MobileNav
    │   │   └── Sheet (shadcn/ui)
    │   └── CTAButton
    │
    ├── Main Content
    │   ├── Page Components
    │   │   ├── Hero
    │   │   ├── ServicesGrid
    │   │   │   └── ServiceCard[]
    │   │   ├── TeamShowcase
    │   │   │   └── TeamMemberCard[]
    │   │   ├── Testimonials
    │   │   │   └── Card (shadcn/ui)
    │   │   └── ContactForm
    │   │       ├── Form (shadcn/ui)
    │   │       └── Input, Textarea, Button
    │   │
    │   └── Section Components
    │       ├── PageHeader
    │       ├── Breadcrumbs
    │       └── CTASection
    │
    └── Footer
        ├── FooterNav
        ├── ContactInfo
        ├── SocialLinks
        └── LegalLinks
```

### Component Design Patterns

#### 1. Server Components (Default)
```typescript
// app/(marketing)/services/page.tsx
import { ServicesGrid } from '@/components/sections/services-grid'
import { PageHeader } from '@/components/shared/page-header'

export default async function ServicesPage() {
  // Data fetching happens on server
  const services = await getServices()

  return (
    <div className="container">
      <PageHeader
        title="Our Legal Services"
        description="Comprehensive legal solutions for individuals and businesses"
      />
      <ServicesGrid services={services} />
    </div>
  )
}
```

#### 2. Client Components (Interactive)
```typescript
// components/sections/contact-form.tsx
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Form, FormField } from '@/components/ui/form'
import { contactSchema } from '@/lib/validations'

export function ContactForm() {
  const form = useForm({
    resolver: zodResolver(contactSchema)
  })

  // Client-side interactivity
  return <Form>...</Form>
}
```

#### 3. Compound Components
```typescript
// components/ui/card.tsx
export function Card({ children, className, ...props }) {
  return <div className={cn("rounded-lg border", className)} {...props}>{children}</div>
}

Card.Header = function CardHeader({ children, className, ...props }) {
  return <div className={cn("p-6", className)} {...props}>{children}</div>
}

Card.Content = function CardContent({ children, className, ...props }) {
  return <div className={cn("p-6 pt-0", className)} {...props}>{children}</div>
}

Card.Footer = function CardFooter({ children, className, ...props }) {
  return <div className={cn("p-6 pt-0", className)} {...props}>{children}</div>
}
```

## Data Models

### Service Model
```typescript
// types/service.ts
export interface Service {
  id: string
  slug: string
  title: string
  description: string
  shortDescription: string
  icon: string
  category: ServiceCategory
  features: string[]
  process: ProcessStep[]
  faqs: FAQ[]
  relatedServices: string[]
  meta: {
    title: string
    description: string
    keywords: string[]
  }
}

export type ServiceCategory =
  | 'personal-injury'
  | 'family-law'
  | 'employment-law'
  | 'property-conveyancing'
  | 'wills-probate'

export interface ProcessStep {
  step: number
  title: string
  description: string
  duration?: string
}

export interface FAQ {
  question: string
  answer: string
}
```

### Team Member Model
```typescript
// types/team.ts
export interface TeamMember {
  id: string
  slug: string
  name: string
  role: string
  department: Department
  qualifications: string[]
  specializations: string[]
  bio: string
  image: string
  email: string
  phone?: string
  linkedin?: string
  availability: 'available' | 'limited' | 'unavailable'
  languages: string[]
}

export type Department =
  | 'personal-injury'
  | 'family-law'
  | 'employment-law'
  | 'property'
  | 'wills-probate'
  | 'management'
```

### Contact Form Model
```typescript
// types/contact.ts
export interface ContactSubmission {
  name: string
  email: string
  phone: string
  serviceInterest: ServiceCategory
  message: string
  preferredContact: 'email' | 'phone'
  urgency: 'low' | 'medium' | 'high'
  consent: boolean
  timestamp: Date
}
```

## Routing Strategy

### Static Routes (Pre-rendered at Build)
- `/` - Homepage
- `/about` - About page
- `/about/team` - Team directory
- `/about/history` - Firm history
- `/services` - Services overview
- `/contact` - Contact page
- `/privacy-policy` - Privacy policy
- `/terms-of-service` - Terms of service

### Dynamic Routes (ISR - Incremental Static Regeneration)
- `/services/[slug]` - Individual service pages
  - Revalidate: 3600 seconds (1 hour)
- `/resources/blog/[slug]` - Blog posts
  - Revalidate: 1800 seconds (30 minutes)
- `/resources/guides/[slug]` - Legal guides
  - Revalidate: 3600 seconds (1 hour)

### API Routes
- `POST /api/contact` - Contact form submission
- `POST /api/consultation` - Book consultation
- `POST /api/newsletter` - Newsletter subscription
- `GET /api/services` - Service data (if needed for client-side fetching)

## State Management Strategy

### Server State (Preferred)
- Use React Server Components for data fetching
- Pass data as props from Server to Client Components
- Utilize Next.js caching strategies

### Client State (When Necessary)
- **Local State**: `useState` for component-specific state
- **Form State**: React Hook Form for complex forms
- **Global State**: React Context for theme, user preferences
- **URL State**: `useSearchParams` for filters, pagination

### No Heavy State Management Libraries
- Avoid Redux, Zustand, etc. unless absolutely necessary
- Server Components eliminate most client state needs

## Performance Strategy

### Core Web Vitals Targets
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1
- **INP (Interaction to Next Paint)**: < 200ms

### Optimization Techniques

#### 1. Image Optimization
```typescript
// Use Next.js Image component
import Image from 'next/image'

<Image
  src="/images/team/lawyer.jpg"
  alt="John Doe, Senior Partner"
  width={400}
  height={400}
  priority={false}
  placeholder="blur"
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
/>
```

#### 2. Font Optimization
```typescript
// app/layout.tsx
import { Inter, Playfair_Display } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap'
})
```

#### 3. Code Splitting
- Automatic code splitting with App Router
- Dynamic imports for heavy components
```typescript
const HeavyComponent = dynamic(() => import('./heavy-component'), {
  loading: () => <Skeleton />,
  ssr: false
})
```

#### 4. Caching Strategy
```typescript
// Static data with long cache
export const revalidate = 3600 // 1 hour

// Dynamic data with short cache
export const revalidate = 300 // 5 minutes

// On-demand revalidation
await revalidatePath('/services/[slug]')
```

## SEO Strategy

### Metadata Configuration
```typescript
// app/(marketing)/services/[slug]/page.tsx
import { Metadata } from 'next'

export async function generateMetadata({ params }): Promise<Metadata> {
  const service = await getService(params.slug)

  return {
    title: service.meta.title,
    description: service.meta.description,
    keywords: service.meta.keywords,
    openGraph: {
      title: service.meta.title,
      description: service.meta.description,
      images: [service.image],
      type: 'website',
      locale: 'en_GB',
      siteName: 'Jennings Solicitors'
    },
    twitter: {
      card: 'summary_large_image',
      title: service.meta.title,
      description: service.meta.description,
      images: [service.image]
    },
    alternates: {
      canonical: `https://jenningssolicitors.co.uk/services/${params.slug}`
    }
  }
}
```

### Structured Data (Schema.org)
```typescript
// components/shared/schema-markup.tsx
export function LegalServiceSchema({ service }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: service.title,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: 'Jennings Solicitors',
      url: 'https://jenningssolicitors.co.uk'
    },
    areaServed: 'United Kingdom',
    availableLanguage: 'en'
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
```

### Sitemap Generation
```typescript
// app/sitemap.ts
export default async function sitemap() {
  const services = await getServices()

  return [
    {
      url: 'https://jenningssolicitors.co.uk',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    ...services.map(service => ({
      url: `https://jenningssolicitors.co.uk/services/${service.slug}`,
      lastModified: service.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.8,
    }))
  ]
}
```

## Responsive Design Strategy

### Breakpoints (Tailwind CSS)
```javascript
// tailwind.config.ts
module.exports = {
  theme: {
    screens: {
      'sm': '640px',   // Mobile landscape
      'md': '768px',   // Tablet portrait
      'lg': '1024px',  // Tablet landscape / Small desktop
      'xl': '1280px',  // Desktop
      '2xl': '1536px', // Large desktop
    }
  }
}
```

### Mobile-First Approach
```tsx
// Default styles are mobile, then add larger breakpoints
<div className="
  grid
  grid-cols-1        // Mobile: 1 column
  md:grid-cols-2     // Tablet: 2 columns
  lg:grid-cols-3     // Desktop: 3 columns
  gap-6
">
  {services.map(service => <ServiceCard key={service.id} {...service} />)}
</div>
```

### Touch-Friendly Design
- Minimum touch target: 44x44px
- Adequate spacing between interactive elements
- Swipe gestures for mobile navigation
- No hover-dependent interactions

## Accessibility Implementation

### Semantic HTML
```tsx
<header>
  <nav aria-label="Main navigation">
    <ul role="list">
      <li><a href="/services">Services</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <h1>Page Title</h1>
    <section aria-labelledby="services-heading">
      <h2 id="services-heading">Our Services</h2>
    </section>
  </article>
</main>

<footer>
  <nav aria-label="Footer navigation">
    ...
  </nav>
</footer>
```

### Keyboard Navigation
```tsx
// Ensure all interactive elements are keyboard accessible
<Button
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick()
    }
  }}
>
  Contact Us
</Button>
```

### ARIA Attributes
```tsx
<button
  aria-expanded={isOpen}
  aria-controls="mobile-menu"
  aria-label="Toggle navigation menu"
>
  <MenuIcon aria-hidden="true" />
</button>

<div
  id="mobile-menu"
  role="navigation"
  aria-hidden={!isOpen}
>
  ...
</div>
```

### Skip Links
```tsx
// app/layout.tsx
<a
  href="#main-content"
  className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
>
  Skip to main content
</a>
```

## Security Considerations

### Form Security
- CSRF protection via API routes
- Rate limiting on contact forms
- Input validation with Zod
- Sanitize user input
- Honeypot fields for spam prevention

### Content Security Policy
```typescript
// next.config.js
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline';"
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin'
  }
]
```

### Environment Variables
```bash
# .env.local (never commit)
NEXT_PUBLIC_SITE_URL=https://jenningssolicitors.co.uk
CONTACT_EMAIL_API_KEY=xxx
ANALYTICS_ID=xxx
```

## Testing Strategy

### Unit Tests (Jest + React Testing Library)
```typescript
// __tests__/components/service-card.test.tsx
describe('ServiceCard', () => {
  it('renders service title and description', () => {
    render(<ServiceCard {...mockService} />)
    expect(screen.getByText(mockService.title)).toBeInTheDocument()
  })

  it('is keyboard accessible', () => {
    render(<ServiceCard {...mockService} />)
    const link = screen.getByRole('link')
    link.focus()
    expect(link).toHaveFocus()
  })
})
```

### Integration Tests
```typescript
// __tests__/pages/contact.test.tsx
describe('Contact Page', () => {
  it('submits form successfully', async () => {
    render(<ContactPage />)

    await userEvent.type(screen.getByLabelText('Name'), 'John Doe')
    await userEvent.type(screen.getByLabelText('Email'), 'john@example.com')
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))

    await waitFor(() => {
      expect(screen.getByText('Thank you')).toBeInTheDocument()
    })
  })
})
```

### E2E Tests (Playwright)
```typescript
// tests/e2e/navigation.spec.ts
test('navigates through service pages', async ({ page }) => {
  await page.goto('/')
  await page.click('text=Services')
  await page.click('text=Personal Injury')

  await expect(page).toHaveURL(/\/services\/personal-injury/)
  await expect(page.locator('h1')).toContainText('Personal Injury')
})
```

### Accessibility Tests
```typescript
// tests/accessibility/a11y.spec.ts
test('homepage is accessible', async ({ page }) => {
  await page.goto('/')

  const accessibilityScanResults = await new AxeBuilder({ page })
    .analyze()

  expect(accessibilityScanResults.violations).toEqual([])
})
```

## Deployment Strategy

### Vercel (Recommended)
```json
// vercel.json
{
  "framework": "nextjs",
  "regions": ["lhr1"],
  "env": {
    "NEXT_PUBLIC_SITE_URL": "https://jenningssolicitors.co.uk"
  },
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        }
      ]
    }
  ]
}
```

### CI/CD Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Build
        run: npm run build

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## Monitoring & Analytics

### Performance Monitoring
- Vercel Analytics (built-in)
- Google Lighthouse CI
- Core Web Vitals monitoring

### Error Tracking
- Sentry integration for error monitoring
- Next.js built-in error boundaries

### User Analytics
- Google Analytics 4
- Privacy-compliant tracking
- Cookie consent management

## Documentation Requirements

### For Developers
1. **README.md**: Getting started guide
2. **CONTRIBUTING.md**: Development guidelines
3. **COMPONENT_GUIDE.md**: Component usage examples
4. **API_REFERENCE.md**: API route documentation

### For Content Managers
1. **CONTENT_GUIDE.md**: How to update content
2. **STYLE_GUIDE.md**: Brand guidelines
3. **SEO_GUIDE.md**: SEO best practices

## Migration Plan

### Phase 1: Foundation (Week 1)
- Set up Next.js project
- Configure shadcn/ui
- Create base layouts
- Implement navigation

### Phase 2: Static Pages (Week 2)
- Homepage
- About pages
- Service overview
- Contact page

### Phase 3: Dynamic Content (Week 3)
- Individual service pages
- Team member profiles
- Blog/resources section

### Phase 4: Optimization (Week 4)
- Performance optimization
- SEO implementation
- Accessibility audit
- Testing

### Phase 5: Launch (Week 5)
- Final testing
- Content population
- DNS migration
- Go live

## Success Metrics

### Technical Metrics
- Lighthouse score > 90 (all categories)
- Core Web Vitals: All "Good"
- Build time < 2 minutes
- Page load time < 2 seconds
- Zero accessibility violations

### Business Metrics
- Contact form submissions
- Consultation bookings
- Time on site
- Bounce rate
- Mobile vs desktop usage

## Risk Mitigation

### Technical Risks
1. **Third-party dependencies**: Pin versions, regular security audits
2. **Performance degradation**: Continuous monitoring, performance budgets
3. **SEO impact**: Careful migration, 301 redirects, sitemap updates
4. **Browser compatibility**: Testing matrix, progressive enhancement

### Business Risks
1. **Downtime during migration**: Blue-green deployment strategy
2. **Content loss**: Comprehensive backup, content audit
3. **User confusion**: Clear navigation, familiar structure
4. **Search ranking drop**: SEO best practices, redirect strategy

## Conclusion

This architecture provides a solid foundation for the Jennings Solicitors website modernization. It prioritizes:

- **Performance**: Fast loading, optimized images, efficient code
- **Accessibility**: WCAG 2.1 AA compliance
- **SEO**: Proper metadata, structured data, sitemap
- **Maintainability**: Clean code, TypeScript, modular components
- **Scalability**: Server components, efficient caching, CDN delivery

The use of Next.js 14+ with App Router and shadcn/ui ensures a modern, professional website that serves both the firm's clients and internal stakeholders effectively.
