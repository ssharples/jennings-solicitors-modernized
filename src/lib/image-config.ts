/**
 * Image Configuration for Jennings Solicitors
 * Central configuration for all images with optimization settings
 */

export const IMAGE_BASE_URL = 'https://www.jenningssolicitors.com/img'

/**
 * Image paths mapped to their original URLs
 */
export const IMAGES = {
  // Brand logos
  logo: {
    header: `${IMAGE_BASE_URL}/layout/logo-jennings-solicitors-3.png`,
    footer: `${IMAGE_BASE_URL}/layout/logo-jennings-solicitors-white.png`,
  },

  // Service page hero images
  services: {
    familyLaw: `${IMAGE_BASE_URL}/family-breakdown-and-divorce-family-law-solicitors-milton-keynes-3.jpg`,
    willsProbate: `${IMAGE_BASE_URL}/wills-and-probate-solicitors-milton-keynes-3.jpg`,
    conveyancing: `${IMAGE_BASE_URL}/moving-home-conveyancing-solicitors-milton-keynes-3.jpg`,
    personalInjury: `${IMAGE_BASE_URL}/personal-injury-solicitors-milton-keynes-3.jpg`,
    employment: `${IMAGE_BASE_URL}/employment-and-business-solicitors-milton-keynes-3.jpg`,
  },

  // Footer badges
  footer: {
    paymentMethods: `${IMAGE_BASE_URL}/layout/payment-methods-accepted.png`,
    webDesigner: 'https://www.thewebworkshop.co.uk/img/logo-white.png',
  },
} as const

/**
 * Image component props for different use cases
 */
export const IMAGE_SIZES = {
  logo: {
    header: {
      width: 300,
      height: 80,
      priority: true,
      quality: 90,
    },
    footer: {
      width: 250,
      height: 70,
      priority: false,
      quality: 85,
    },
  },
  hero: {
    width: 1920,
    height: 600,
    priority: true,
    quality: 85,
    sizes: '100vw',
  },
  card: {
    width: 600,
    height: 400,
    priority: false,
    quality: 80,
    sizes: '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  },
  badge: {
    width: 200,
    height: 50,
    priority: false,
    quality: 75,
  },
} as const

/**
 * Alt text for images (accessibility)
 */
export const IMAGE_ALT_TEXT = {
  logo: {
    header: 'Jennings Solicitors - Milton Keynes Law Firm',
    footer: 'Jennings Solicitors',
  },
  services: {
    familyLaw: 'Family law consultation at Jennings Solicitors',
    willsProbate: 'Wills and probate legal services',
    conveyancing: 'Property conveyancing services',
    personalInjury: 'Personal injury legal representation',
    employment: 'Employment and business law services',
  },
  footer: {
    paymentMethods: 'Accepted payment methods',
    webDesigner: 'Website by The Web Workshop',
  },
} as const

/**
 * Component-to-image mapping
 * Documents which components use which images
 */
export const IMAGE_USAGE_MAP = {
  'src/components/layout/header.tsx': [
    IMAGES.logo.header,
  ],
  'src/components/layout/footer.tsx': [
    IMAGES.logo.footer,
    IMAGES.footer.paymentMethods,
    IMAGES.footer.webDesigner,
  ],
  'src/app/(marketing)/services/family-law/page.tsx': [
    IMAGES.services.familyLaw,
  ],
  'src/app/(marketing)/services/wills-probate/page.tsx': [
    IMAGES.services.willsProbate,
  ],
  'src/app/(marketing)/services/property-conveyancing/page.tsx': [
    IMAGES.services.conveyancing,
  ],
  'src/app/(marketing)/services/personal-injury/page.tsx': [
    IMAGES.services.personalInjury,
  ],
  'src/app/(marketing)/services/employment-law/page.tsx': [
    IMAGES.services.employment,
  ],
} as const

/**
 * Fallback strategy for failed image loads
 */
export const IMAGE_FALLBACKS = {
  logo: '/img/fallback-logo.png',
  hero: '/img/fallback-hero.jpg',
  service: '/img/fallback-service.jpg',
} as const

/**
 * Loading placeholder configuration
 */
export const IMAGE_PLACEHOLDERS = {
  blur: true,
  blurDataURL: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==',
}
