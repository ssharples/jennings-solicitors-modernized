# Deployment Guide - Jennings Solicitors Website

## Quick Start Deployment

### Prerequisites
- Node.js 18+ installed
- Vercel account (free tier works)
- Git repository connected (optional but recommended)

---

## Option 1: Vercel CLI Deployment (Recommended)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Deploy to Production
```bash
cd /Users/dev/new_websites/projects/jenningssolicitors
vercel --prod
```

**Expected Output:**
```
✓ Deployment complete!
Production: https://jennings-solicitors-xxx.vercel.app
```

---

## Option 2: Vercel Dashboard Deployment

### Step 1: Push to GitHub
```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit: Jennings Solicitors website"

# Create GitHub repo and push
git remote add origin https://github.com/YOUR_USERNAME/jennings-solicitors.git
git push -u origin main
```

### Step 2: Import to Vercel
1. Visit https://vercel.com/new
2. Import your GitHub repository
3. Configure project settings:
   - **Framework Preset:** Next.js
   - **Root Directory:** ./
   - **Build Command:** `npm run build`
   - **Output Directory:** .next
4. Click "Deploy"

---

## Environment Variables Configuration

### Required Variables

Add these in Vercel Dashboard → Settings → Environment Variables:

```bash
# Production URL (update after first deployment)
NEXT_PUBLIC_SITE_URL=https://jenningssolicitors.co.uk

# Optional: Contact Form API Key
CONTACT_EMAIL_API_KEY=your_api_key_here

# Optional: Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Optional: Sentry Error Tracking
SENTRY_DSN=your_sentry_dsn_here
```

---

## Custom Domain Setup

### Step 1: Add Domain in Vercel
1. Go to Project Settings → Domains
2. Add your domain: `jenningssolicitors.co.uk`
3. Add www subdomain: `www.jenningssolicitors.co.uk`

### Step 2: Configure DNS

Update your domain's DNS records:

#### For Cloudflare or DNS Provider:
```
Type: CNAME
Name: @
Value: cname.vercel-dns.com
```

```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

#### Alternative (A Records):
```
Type: A
Name: @
Value: 76.76.21.21
```

**Wait 24-48 hours for DNS propagation**

---

## SSL Certificate

Vercel automatically provisions SSL certificates:
- ✅ Automatic HTTPS
- ✅ Auto-renewal
- ✅ HTTP → HTTPS redirect

**No manual configuration needed!**

---

## Post-Deployment Checklist

### Immediate (Within 1 Hour)

```bash
# 1. Verify deployment
curl -I https://your-deployment-url.vercel.app

# 2. Check all pages
open https://your-deployment-url.vercel.app
open https://your-deployment-url.vercel.app/about
open https://your-deployment-url.vercel.app/contact
open https://your-deployment-url.vercel.app/services/personal-injury

# 3. Run Lighthouse audit
lighthouse https://your-deployment-url.vercel.app --view
```

### Within 24 Hours

- [ ] Verify all pages load correctly
- [ ] Test contact form submission
- [ ] Check mobile responsiveness
- [ ] Run full Lighthouse audit
- [ ] Test on multiple browsers
- [ ] Verify analytics tracking
- [ ] Check error monitoring

### Within 1 Week

- [ ] Submit to Google Search Console
- [ ] Submit sitemap.xml
- [ ] Monitor Core Web Vitals
- [ ] Review analytics data
- [ ] Check for 404 errors
- [ ] Monitor uptime

---

## Monitoring Setup

### 1. Vercel Analytics (Built-in)
Already enabled! View in Vercel Dashboard → Analytics

### 2. Google Analytics 4

Add to `.env.local`:
```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Create `src/lib/analytics.ts`:
```typescript
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID

export const pageview = (url: string) => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  })
}
```

### 3. Error Monitoring - Sentry

```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

Configure `sentry.client.config.ts` and `sentry.server.config.ts`

---

## Performance Optimization

### After First Deploy

1. **Review Vercel Analytics**
   - Check real user metrics
   - Identify slow pages
   - Monitor Core Web Vitals

2. **Run Lighthouse CI**
```bash
npm install -g @lhci/cli

lhci autorun --upload.target=temporary-public-storage
```

3. **Optimize Images**
   - Add images to `/public/images/`
   - Use Next.js Image component
   - Set proper dimensions

4. **Enable Caching**
Already optimized with Next.js static generation!

---

## Rollback Procedure

### If Issues Found After Deployment

```bash
# List recent deployments
vercel ls

# Rollback to previous deployment
vercel rollback [deployment-url]
```

### Emergency Rollback via Dashboard
1. Go to Vercel Dashboard → Deployments
2. Find previous working deployment
3. Click "..." → "Promote to Production"

---

## Continuous Deployment

### Auto-Deploy on Git Push

Once connected to GitHub, every push to `main` branch automatically deploys!

```bash
# Make changes
git add .
git commit -m "Update content"
git push origin main

# Vercel automatically deploys!
```

### Preview Deployments

- Every branch gets a preview URL
- Pull requests get deployment previews
- Test before merging to main

---

## Troubleshooting

### Build Fails

```bash
# Check build logs in Vercel Dashboard
# Or run locally:
npm run build
```

### Environment Variables Not Working

- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Redeploy after adding variables
- Check Vercel Dashboard → Settings → Environment Variables

### Domain Not Working

- Verify DNS records (use `dig` or `nslookup`)
- Wait 24-48 hours for propagation
- Check Vercel Dashboard → Domains for status

### SSL Certificate Issues

- Vercel auto-provisions certificates
- If issues persist, remove and re-add domain
- Contact Vercel support if needed

---

## Performance Targets

After deployment, verify:

| Metric | Target | Tool |
|--------|--------|------|
| Lighthouse Performance | ≥ 90 | Chrome DevTools |
| Lighthouse Accessibility | ≥ 90 | Chrome DevTools |
| LCP | < 2.5s | Web Vitals |
| FID | < 100ms | Web Vitals |
| CLS | < 0.1 | Web Vitals |
| Uptime | ≥ 99.9% | Vercel Dashboard |

---

## SEO Post-Deployment

### 1. Submit to Google Search Console

```
1. Visit https://search.google.com/search-console
2. Add property: jenningssolicitors.co.uk
3. Verify ownership (Vercel makes this easy)
4. Submit sitemap: https://jenningssolicitors.co.uk/sitemap.xml
```

### 2. Submit to Bing Webmaster Tools

```
1. Visit https://www.bing.com/webmasters
2. Add site
3. Verify ownership
4. Submit sitemap
```

### 3. Generate Sitemap

Already auto-generated by Next.js!
Access at: `https://your-domain.com/sitemap.xml`

---

## Maintenance Schedule

### Daily (Automated)
- Uptime monitoring
- Error tracking
- Performance monitoring

### Weekly
- Review analytics
- Check error logs
- Monitor Core Web Vitals

### Monthly
- Run Lighthouse audit
- Update dependencies
- Review security advisories
- Check for broken links

### Quarterly
- Full accessibility audit
- Load testing
- Content review
- SEO audit

---

## Support Resources

### Vercel Documentation
- https://vercel.com/docs
- https://nextjs.org/docs

### Monitoring Tools
- Vercel Analytics: Built-in dashboard
- Google Analytics: https://analytics.google.com
- Search Console: https://search.google.com/search-console

### Community Support
- Next.js Discord: https://discord.gg/nextjs
- Vercel Discord: https://vercel.com/discord

---

## Deployment Completion Checklist

After following this guide, verify:

- [x] Site builds successfully locally
- [ ] Deployed to Vercel
- [ ] Custom domain configured (optional)
- [ ] SSL certificate active
- [ ] Environment variables set
- [ ] Analytics tracking enabled
- [ ] Error monitoring configured
- [ ] Lighthouse scores ≥ 90
- [ ] All pages accessible
- [ ] Contact form functional
- [ ] Mobile-responsive verified
- [ ] Submitted to search engines
- [ ] Monitoring setup complete

---

## Quick Commands Reference

```bash
# Deploy to production
vercel --prod

# Check deployment status
vercel ls

# View deployment logs
vercel logs [deployment-url]

# Rollback deployment
vercel rollback [deployment-url]

# Run local build
npm run build
npm run start

# Run development server
npm run dev
```

---

**Deployment Status:** Ready for production deployment

**Next Step:** Run `vercel --prod` to deploy!

**Questions?** Refer to the comprehensive validation report in `docs/PRODUCTION_VALIDATION.md`
