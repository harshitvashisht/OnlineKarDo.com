import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'
import react from '@vitejs/plugin-react'

const root = process.cwd()
const dist = path.join(root, 'dist')
const vite = await createServer({
  configFile: false,
  root,
  plugins: [react()],
  resolve: { conditions: ['import', 'module'] },
  ssr: {
    noExternal: ['react-router', 'react-router-dom'],
    resolve: { conditions: ['import', 'module'] },
  },
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  logLevel: 'error',
})

try {
  const { StaticApp } = await vite.ssrLoadModule('/src/App.tsx')
  const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8')
  const template = await readFile(path.join(dist, 'index.html'), 'utf8')
  const routes = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map(([, url]) => new URL(url).pathname || '/')

  for (const route of routes) {
    const helmetContext = {}
    const app = React.createElement(StaticApp, { location: route, helmetContext })
    const content = renderToString(app)
    const helmet = helmetContext.helmet
    const headTags = helmet
      ? ['title', 'base', 'meta', 'link', 'style', 'script', 'noscript']
        .map((key) => helmet[key]?.toString() ?? '')
        .join('')
      : ''

    if (!content || !headTags) {
      throw new Error(`Could not render route metadata for ${route}`)
    }

    const html = template
      .replace(/\s*<meta name="description"[^>]*\/>/, '')
      .replace(/\s*<title>.*?<\/title>/s, '')
      .replace('</head>', `${headTags}</head>`)
      .replace('<div id="root"></div>', `<div id="root">${content}</div>`)

    const output = route === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, route.replace(/^\//, ''), 'index.html')
    await mkdir(path.dirname(output), { recursive: true })
    await writeFile(output, html)
  }

  console.log(`Pre-rendered ${routes.length} crawlable routes.`)
} finally {
  await vite.close()
}
