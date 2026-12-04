import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import { canonicalOrigin, staticRoutes } from './src/routes/registry.mjs'

const rootDir = dirname(fileURLToPath(import.meta.url))

const hosting = JSON.parse(readFileSync(resolve(rootDir, 'vercel.json'), 'utf8'))
const globalHeaders = Object.fromEntries(hosting.headers.find(rule => rule.source === '/(.*)').headers.map(({key, value}) => [key, value]))

export default defineConfig(({ isSsrBuild }) => ({
  preview: { headers: globalHeaders },
  plugins: [{name:'pb4-canonical-origin', transformIndexHtml: {order:'pre', handler:html=>html.replaceAll('https://www.gregcieslik.pl',canonicalOrigin)}}],
  esbuild: {
    jsx: 'automatic',
  },
  build: isSsrBuild ? {
    outDir: '.pb4-ssg',
    emptyOutDir: true,
    copyPublicDir: false,
    emitAssets: true,
  } : {
    manifest: true,
    rollupOptions: {
      input: {
        index: resolve(rootDir, 'index.html'),
        ...Object.fromEntries(staticRoutes.map(r=>[r.id,resolve(rootDir,r.file)])),
      },
    },
  },
}))
