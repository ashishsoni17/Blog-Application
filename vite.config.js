import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({

  plugins: [react(),
    tailwindcss(),
  ],
  theme: {
    extend: {
      colors: {
        'sky': '#3498DB',
        'charcoal': '#2c3e50',
        'off-white': '#F7F9FC',
        'blue' : '#3B82F6',
        'slate': {
          600: '#475569',
          300: '#cbd5e1',
          200: '#e2e8f0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  
})
