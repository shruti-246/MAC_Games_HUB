import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' makes the build work from any folder (Vercel, GitHub Pages or a plain file share).
export default defineConfig({
  base: './',
  plugins: [react()],
  // KaTeX is most of the bundle; one ~165 kB gzipped file is fine for this app.
  build: { chunkSizeWarningLimit: 700 },
})