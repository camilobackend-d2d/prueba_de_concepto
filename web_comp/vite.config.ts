import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5002, // Puerto para el servidor de desarrollo
  },
  build: {
    lib: {
      entry: './src/main.jsx',
      name: 'MiWidget',
      fileName: 'mi-widget',
      formats: ['iife'] // Formato ideal para un simple <script src="...">
    },
    rollupOptions: {
      // Definimos esto para que React se incluya dentro del bundle final
      output: {
        extend: true,
      }
    }
  },
  define: {
    // Esto define la variable globalmente para el navegador
    'process.env.NODE_ENV': JSON.stringify('production'),
    'process.env': {} 
  }
})
