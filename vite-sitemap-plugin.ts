import { defineConfig } from 'vite'
import fs from 'fs'
import path from 'path'

const BASE_URL = 'https://onlinekardo.com'

const staticRoutes = [
  '',
  '/how',
  '/plans',
  '/services',
  '/industries',
  '/industries/ecommerce-retail',
  '/industries/healthcare',
  '/industries/real-estate',
  '/industries/restaurants-hospitality',
  '/industries/professional-services',
  '/industries/consulting',
  '/industries/education-training',
  '/web-development',
  '/whatsapp-commerce',
  '/local-discovery',
  '/contact',
  '/fineprint',
]

const serviceIds = [
  'one-page-business-website',
  '3-5-page-business-website',
  'whatsapp-ordering-catalogue',
  'razorpay-payment-page-or-link',
  'razorpay-supported-payment-catalogue',
  'digital-product-catalogue',
  'digital-menu-with-qr-code',
  'google-business-profile-setup',
  'instagram-business-setup',
  'facebook-business-page-setup',
  'whatsapp-business-profile-setup',
  'link-in-bio-business-page',
  'domain-and-business-email-setup',
  'basic-seo-setup',
]

const caseStudySlugs = [
  'bakery-one-page-website',
  'clinic-three-page-website',
  'garment-shop-whatsapp-catalogue',
  'cafe-digital-menu-qr',
  'restaurant-payment-links',
  'supermarket-google-business-profile',
  'salon-instagram-setup',
  'home-kitchen-whatsapp-ordering',
  'handmade-gifts-link-in-bio',
  'event-decor-facebook-page',
  'ac-repair-domain-email',
  'yoga-studio-basic-seo',
  'homestay-website-redesign',
  'dental-clinic-google-business',
  'hardware-store-whatsapp-catalogue',
  'nursery-farm-produce-menu',
  'pg-hostel-payment-links',
  'school-website-redesign',
  'coaching-centre-whatsapp-ordering',
  'builder-website-redesign',
  'showroom-digital-catalogue',
  'gym-instagram-setup',
  'photographer-link-in-bio',
  'florist-facebook-page',
]

export function sitemapPlugin() {
  return {
    name: 'sitemap-plugin',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist')
      const sitemapPath = path.join(distDir, 'sitemap.xml')
      const robotsPath = path.join(distDir, 'robots.txt')

      const today = new Date().toISOString().split('T')[0]

      const sitemapUrls = [
        ...staticRoutes.map(route => ({
          url: `${BASE_URL}${route}`,
          lastmod: today,
          changefreq: route === '' ? 'weekly' : 'monthly',
          priority: route === '' ? '1.0' : '0.8',
        })),
        ...serviceIds.map(id => ({
          url: `${BASE_URL}/services/${id}`,
          lastmod: today,
          changefreq: 'monthly',
          priority: '0.7',
        })),
        ...caseStudySlugs.map(slug => ({
          url: `${BASE_URL}/case-studies/${slug}`,
          lastmod: today,
          changefreq: 'monthly',
          priority: '0.6',
        })),
      ]

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls.map(u => `  <url>
    <loc>${u.url}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`

      const robots = `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: CCBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`

      fs.writeFileSync(sitemapPath, sitemap)
      fs.writeFileSync(robotsPath, robots)

      console.log('✅ Generated sitemap.xml and robots.txt')
    },
  }
}