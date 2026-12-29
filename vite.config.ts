import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import { vitePrerenderPlugin } from 'vite-prerender-plugin'
import { PRERENDER_ROUTES } from './src/seo/routes.ts'
import {
  generateAiCatalogJson,
  generateLlmsTxt,
  generateRobotsTxt,
  generateSitemapXml,
} from './src/seo/agentic/llms.ts'

/**
 * Emits and serves domain-root discoverability files (`llms.txt`, `robots.txt`,
 * `sitemap.xml`, `.well-known/ai-catalog.json`).
 */
function seoDiscoverabilityPlugin(): Plugin {
  let isBuild = false
  let scheduledExit = false
  const artifacts: Record<string, { fileName: string; contentType: string; getContent: () => string }> = {
    '/llms.txt': {
      fileName: 'llms.txt',
      contentType: 'text/markdown; charset=utf-8',
      getContent: () => generateLlmsTxt(),
    },
    '/robots.txt': {
      fileName: 'robots.txt',
      contentType: 'text/plain; charset=utf-8',
      getContent: () => generateRobotsTxt(),
    },
    '/sitemap.xml': {
      fileName: 'sitemap.xml',
      contentType: 'application/xml; charset=utf-8',
      getContent: () => generateSitemapXml(),
    },
    '/.well-known/ai-catalog.json': {
      fileName: '.well-known/ai-catalog.json',
      contentType: 'application/json; charset=utf-8',
      getContent: () => generateAiCatalogJson(),
    },
  }

  return {
    name: 'maple-seo-discoverability',
    configResolved(config) {
      isBuild = config.command === 'build'
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = req.url?.split('?')[0]
        const artifact = pathname ? artifacts[pathname] : undefined
        if (!artifact) {
          next()
          return
        }
        res.statusCode = 200
        res.setHeader('Content-Type', artifact.contentType)
        res.end(artifact.getContent())
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = req.url?.split('?')[0]
        const artifact = pathname ? artifacts[pathname] : undefined
        if (!artifact) {
          next()
          return
        }
        res.statusCode = 200
        res.setHeader('Content-Type', artifact.contentType)
        res.end(artifact.getContent())
      })
    },
    generateBundle() {
      for (const artifact of Object.values(artifacts)) {
        this.emitFile({
          type: 'asset',
          fileName: artifact.fileName,
          source: artifact.getContent(),
        })
      }
    },
    closeBundle() {
      if (!isBuild || scheduledExit) return
      scheduledExit = true
      // Vite 8 + vite-prerender-plugin can leave a worker MessagePort open after emitting dist/.
      setTimeout(() => process.exit(0), 500)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
    vitePrerenderPlugin({
      renderTarget: '#root',
      prerenderScript: fileURLToPath(new URL('./src/prerender.tsx', import.meta.url)),
      additionalPrerenderRoutes: [...PRERENDER_ROUTES],
    }),
    seoDiscoverabilityPlugin(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
