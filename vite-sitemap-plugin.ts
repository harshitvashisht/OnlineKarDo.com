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

User-agent: Googlebot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: CCBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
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
