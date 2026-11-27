import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset paths relative so the build works on Netlify or any static host.
export default defineConfig({
  base: './',
  plugins: [react()],
})
