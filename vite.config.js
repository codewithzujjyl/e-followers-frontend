import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss()
  ],
   define: {
    // Polyfill for global
    global: 'window',
    'process.env': {}
  },
  resolve: {
    alias: {
      // Add buffer polyfill
      buffer: 'buffer/',
    }
  },
  optimizeDeps: {
    include: ['buffer', 'sockjs-client', '@stomp/stompjs'],
  }
})
