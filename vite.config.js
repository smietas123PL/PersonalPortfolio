import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const rootDir = dirname(fileURLToPath(import.meta.url))

const hosting = JSON.parse(readFileSync(resolve(rootDir, 'vercel.json'), 'utf8'))
const globalHeaders = Object.fromEntries(hosting.headers.find(rule => rule.source === '/(.*)').headers.map(({key, value}) => [key, value]))

export default defineConfig(({ isSsrBuild }) => ({
  preview: { headers: globalHeaders },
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
        pl: resolve(rootDir, 'pl/index.html'),
        en: resolve(rootDir, 'en/index.html'),
      },
    },
  },
}))
