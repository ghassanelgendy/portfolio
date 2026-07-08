import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'rewrite-cisco',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          const url = new URL(req.url || '', 'http://localhost')
          if (url.pathname === '/cisco' || url.pathname === '/cisco/') {
            req.url = '/cisco.html' + url.search
          }
          next()
        })
      }
    }
  ],
  build: {
    // Increase chunk size warning limit (in kB)
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Better code splitting for improved caching
        manualChunks: {
          // Vendor chunks - split large dependencies
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-three': ['three', '@react-three/fiber', '@react-three/drei'],
          'vendor-gsap': ['gsap'],
          'vendor-supabase': ['@supabase/supabase-js'],
        },
      },
    },
  },
})
