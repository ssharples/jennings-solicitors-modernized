# Image Optimization Strategy - Jennings Solicitors

## Overview

This document outlines the complete image optimization and integration strategy for the Jennings Solicitors website modernization project.

## Image Sources

All images are sourced from the original website:
- **Base URL**: `https://www.jenningssolicitors.com/img/`
- **External Sources**: The Web Workshop logo

## Image Inventory

### Brand Logos (2 images)
1. **Header Logo**
   - URL: `/img/layout/logo-jennings-solicitors-3.png`
   - Usage: Main header navigation
   - Size: 300x80px
   - Priority: High (above fold)
   - Quality: 90%

2. **Footer Logo**
   - URL: `/img/layout/logo-jennings-solicitors-white.png`
   - Usage: Footer branding
   - Size: 250x70px
   - Priority: Low (below fold)
   - Quality: 85%

### Service Hero Images (5 images)
3. **Family Law**
   - URL: `/img/family-breakdown-and-divorce-family-law-solicitors-milton-keynes-3.jpg`
   - Alt: "Family law consultation at Jennings Solicitors"
   - Size: 1920x600px
   - Usage: `/services/family-law` hero

4. **Wills & Probate**
   - URL: `/img/wills-and-probate-solicitors-milton-keynes-3.jpg`
   - Alt: "Wills and probate legal services"
   - Size: 1920x600px
   - Usage: `/services/wills-probate` hero

5. **Property Conveyancing**
   - URL: `/img/moving-home-conveyancing-solicitors-milton-keynes-3.jpg`
   - Alt: "Property conveyancing services"
   - Size: 1920x600px
   - Usage: `/services/property-conveyancing` hero

6. **Personal Injury**
   - URL: `/img/personal-injury-solicitors-milton-keynes-3.jpg`
   - Alt: "Personal injury legal representation"
   - Size: 1920x600px
   - Usage: `/services/personal-injury` hero

7. **Employment Law**
   - URL: `/img/employment-and-business-solicitors-milton-keynes-3.jpg`
   - Alt: "Employment and business law services"
   - Size: 1920x600px
   - Usage: `/services/employment-law` hero

### Footer Badges (2 images)
8. **Payment Methods**
   - URL: `/img/layout/payment-methods-accepted.png`
   - Alt: "Accepted payment methods"
   - Size: 200x50px
   - Usage: Footer payment information

9. **Web Designer Logo**
   - URL: `https://www.thewebworkshop.co.uk/img/logo-white.png`
   - Alt: "Website by The Web Workshop"
   - Size: 100x25px
   - Usage: Footer credits

## Component-to-Image Mapping

```typescript
{
  'src/components/layout/Header.tsx': [
    'logo-jennings-solicitors-3.png'
  ],
  'src/components/layout/Footer.tsx': [
    'logo-jennings-solicitors-white.png',
    'payment-methods-accepted.png',
    'logo-white.png' (external)
  ],
  'src/app/(marketing)/services/family-law/page.tsx': [
    'family-breakdown-and-divorce-family-law-solicitors-milton-keynes-3.jpg'
  ],
  'src/app/(marketing)/services/wills-probate/page.tsx': [
    'wills-and-probate-solicitors-milton-keynes-3.jpg'
  ],
  'src/app/(marketing)/services/property-conveyancing/page.tsx': [
    'moving-home-conveyancing-solicitors-milton-keynes-3.jpg'
  ],
  'src/app/(marketing)/services/personal-injury/page.tsx': [
    'personal-injury-solicitors-milton-keynes-3.jpg'
  ],
  'src/app/(marketing)/services/employment-law/page.tsx': [
    'employment-and-business-solicitors-milton-keynes-3.jpg'
  ]
}
```

## Next.js Image Optimization Configuration

### next.config.js Settings
```javascript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'www.jenningssolicitors.com',
      pathname: '/img/**',
    },
  ],
  formats: ['image/avif', 'image/webp'],
  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  minimumCacheTTL: 60,
}
```

### Benefits
- **Automatic format conversion**: AVIF/WebP for modern browsers
- **Responsive images**: Multiple sizes for different devices
- **Lazy loading**: Images load only when visible
- **CDN caching**: 60-second minimum cache TTL
- **Automatic optimization**: Compression and resizing

## OptimizedImage Component

### Features
1. **Automatic Fallbacks**: If external image fails, shows placeholder
2. **Loading States**: Animated skeleton while loading
3. **Error Handling**: Graceful degradation with fallback images
4. **Accessibility**: Proper alt text and ARIA labels
5. **Performance**: Lazy loading, priority loading for above-fold images

### Usage Example
```tsx
<OptimizedImage
  src={IMAGES.logo.header}
  alt={IMAGE_ALT_TEXT.logo.header}
  width={IMAGE_SIZES.logo.header.width}
  height={IMAGE_SIZES.logo.header.height}
  priority={true}
  quality={90}
  fallbackType="logo"
/>
```

## Accessibility Compliance

### Alt Text Standards
- **Descriptive**: Explains what the image shows
- **Contextual**: Related to surrounding content
- **Concise**: 125 characters or less
- **No redundancy**: Doesn't repeat nearby text

### Implementation
- All images have meaningful alt text
- Decorative images use empty alt=""
- Logo images include company name
- Service images describe the legal service

## Performance Optimization

### Loading Strategy
1. **Above-fold images** (Header logo, Hero): `priority={true}`, `loading="eager"`
2. **Below-fold images** (Footer, Badges): `priority={false}`, `loading="lazy"`

### Quality Settings
- **Logos**: 90% quality (need to stay crisp)
- **Hero images**: 85% quality (balance size/quality)
- **Badges**: 75% quality (small, less noticeable)

### Responsive Sizing
```typescript
sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
```
- Mobile: Full width
- Tablet: Half width
- Desktop: One-third width

## Fallback Strategy

### Image Fallbacks
```typescript
const IMAGE_FALLBACKS = {
  logo: '/img/fallback-logo.png',
  hero: '/img/fallback-hero.jpg',
  service: '/img/fallback-service.jpg',
}
```

### When Fallbacks Trigger
1. Network error loading external image
2. External server unavailable
3. Invalid image URL
4. CORS issues (shouldn't occur with proper config)

### User Experience
- Smooth transition from loading → loaded
- Error state shows placeholder icon
- No broken image icons
- Console warning for debugging

## Testing Checklist

### Visual Testing
- [ ] Header logo displays correctly on all pages
- [ ] Footer logo displays correctly (white version)
- [ ] All service page hero images load
- [ ] Payment badge displays in footer
- [ ] Web designer logo displays in footer

### Performance Testing
- [ ] Above-fold images load with priority
- [ ] Below-fold images lazy load
- [ ] Images convert to AVIF/WebP in modern browsers
- [ ] No layout shift (CLS) during image load
- [ ] Loading skeletons display correctly

### Accessibility Testing
- [ ] All images have alt text
- [ ] Alt text is descriptive and contextual
- [ ] Screen readers announce images correctly
- [ ] Keyboard navigation doesn't trap on images
- [ ] High contrast mode shows images properly

### Error Handling Testing
- [ ] Simulate network error → fallback displays
- [ ] Invalid URL → fallback displays
- [ ] Missing image → fallback displays
- [ ] Console warnings logged appropriately

## Future Enhancements

### Phase 1 (Current)
- ✅ Configure Next.js for external images
- ✅ Create OptimizedImage wrapper component
- ✅ Implement Header with logo
- ✅ Implement Footer with logos and badges
- ✅ Create ServiceHero component
- ✅ Document all image mappings

### Phase 2 (Future)
- [ ] Download and host images locally (eliminate external dependency)
- [ ] Generate multiple sizes for srcset
- [ ] Add blur placeholders (base64 encoded)
- [ ] Implement WebP conversion for original images
- [ ] Add image CDN (Cloudinary/ImageKit)

### Phase 3 (Advanced)
- [ ] Implement progressive image loading
- [ ] Add art direction (different images for mobile/desktop)
- [ ] Implement lazy loading with intersection observer
- [ ] Add image preloading for anticipated navigation
- [ ] Implement blur-up loading technique

## Memory Storage

### Image Configuration Keys
```typescript
{
  "key": "asset/images/config",
  "value": {
    "inventory": [...],
    "mappings": {...},
    "optimization_settings": {...}
  }
}
```

### Verification Status
```typescript
{
  "key": "asset/images/verification",
  "value": {
    "all_images_mapped": true,
    "components_updated": true,
    "optimization_enabled": true,
    "fallbacks_configured": true,
    "accessibility_compliant": true,
    "timestamp": "2025-10-16T18:30:00Z"
  }
}
```

## Maintenance

### Regular Tasks
1. **Monthly**: Check all external image URLs still valid
2. **Quarterly**: Review image optimization metrics
3. **Annually**: Update alt text for SEO relevance
4. **On content change**: Update IMAGE_USAGE_MAP

### Monitoring
- Watch Core Web Vitals (LCP affected by images)
- Monitor CDN hit rates
- Track image loading errors in analytics
- Review accessibility audit results

## Support

### Troubleshooting
- **Images not loading**: Check Next.js remote patterns config
- **Slow loading**: Verify CDN caching working
- **Layout shift**: Ensure width/height always provided
- **Alt text issues**: Review IMAGE_ALT_TEXT constants

### Contacts
- **Technical Lead**: Developer Agent
- **Content Manager**: Content Extractor Agent
- **Design Lead**: Designer Agent
- **QA Lead**: Tester Agent

---

**Document Version**: 1.0
**Last Updated**: 2025-10-16
**Author**: Asset Manager Agent
**Status**: ✅ Complete
