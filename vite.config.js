import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Serve static assets (image/, Videos/) from the public/ folder
  publicDir: 'public',
})
