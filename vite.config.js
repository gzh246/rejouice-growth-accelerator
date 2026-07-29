import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const knownRoutes = new Set(['/', '/work', '/about', '/services', '/contact', '/legal'])
const isUnknownPage = (requestUrl) => {
  const path = new URL(requestUrl, 'http://localhost').pathname.replace(/\/+$/, '') || '/'
  const isAsset = path.includes('.') || path.startsWith('/assets/') || path.startsWith('/@') || path.startsWith('/src/')
  return !isAsset && !knownRoutes.has(path) && !path.startsWith('/work/')
}

function truthfulRouteStatus() {
  return {
    name: 'truthful-route-status',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (!isUnknownPage(request.url)) return next()
        const source = await readFile(resolve('index.html'), 'utf8')
        const html = await server.transformIndexHtml(request.url, source)
        response.statusCode = 404
        response.setHeader('Content-Type', 'text/html; charset=utf-8')
        response.end(html)
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (!isUnknownPage(request.url)) return next()
        const html = await readFile(resolve('dist/client/index.html'), 'utf8')
        response.statusCode = 404
        response.setHeader('Content-Type', 'text/html; charset=utf-8')
        response.end(html)
      })
    },
  }
}

export default defineConfig({
  base: process.env.VITE_PUBLIC_BASE || '/',
  plugins: [truthfulRouteStatus(), react()],
  build: { outDir: 'dist/client' },
})
