import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { wgslVitePlugin } from '@vgpu/wgsl/loader-vite'
import { handleGeminiChatRequest } from './api/chat.js'

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
}

function portfolioSecurityAndChatPlugin(): Plugin {
  let geminiApiKey = ''

  return {
    name: 'portfolio-security-and-chat',
    configResolved(config) {
      const env = loadEnv(config.mode, config.root, '')
      geminiApiKey = env.GEMINI_API_KEY || ''
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
          res.setHeader(key, value)
        }
        if (req.url === '/api/chat') {
          void handleGeminiChatRequest(req, res, geminiApiKey)
          return
        }
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
          res.setHeader(key, value)
        }
        if (req.url === '/api/chat') {
          void handleGeminiChatRequest(req, res, geminiApiKey)
          return
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), wgslVitePlugin(), portfolioSecurityAndChatPlugin()],
  build: {
    sourcemap: false,
  },
  server: {
    port: 3000,
    open: true,
  },
})
