import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the build works from any GitHub Pages subpath (e.g. /cv/)
const base = './'

// CUBISM_ONLY=1 builds just the winning edition for GitHub Pages;
// the default build keeps the full five-edition review shell.
const cubismOnly = process.env.CUBISM_ONLY === '1'

export default defineConfig({
  plugins: [react()],
  base,
  ...(cubismOnly
    ? {
        build: {
          rollupOptions: {
            input: { index: resolve(import.meta.dirname, 'production.html') },
          },
        },
      }
    : {}),
})
