import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://localhost:7230',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      '/product-api': {
        target: 'https://localhost:7241',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/product-api/, ''),
      },
       '/auth-api': {
        target: 'http://localhost:5189',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/auth-api/, ''),
      },
    },
  },
})

