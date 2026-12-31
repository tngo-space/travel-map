import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// build.protomaps.com only allows cross-origin reads from http://localhost:5173.
const server = { host: 'localhost', port: 5173, strictPort: true }
export default defineConfig({ plugins: [react()], server, preview: server })
