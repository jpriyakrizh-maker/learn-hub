import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base:'/learn-hub/',
  server: {
    host: 'localhost',
    port: 5173,
    open: true, // browser-la automatic-a open aagum
  },
})
