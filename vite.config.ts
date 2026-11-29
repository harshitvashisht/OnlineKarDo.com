import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { sitemapPlugin } from './vite-sitemap-plugin.ts'

export default defineConfig({
  plugins: [react(), tailwindcss(), sitemapPlugin()],
  base: '/',
})
