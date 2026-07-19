import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Enable CSS code splitting per async chunk
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // ── Manual chunk splitting for better browser caching ──
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom']
        }
      }
    },
    // Target modern browsers for smaller output
    target: 'es2020',
    // Inline assets smaller than 8KB
    assetsInlineLimit: 8192
  }
})
