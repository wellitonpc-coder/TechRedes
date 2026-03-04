import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path' // Você pode precisar instalar: npm install @types/node -D

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})