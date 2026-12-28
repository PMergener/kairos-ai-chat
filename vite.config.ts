import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // Two pages: the site, and the small page that finishes a sign in.
  build: { rollupOptions: { input: { main: 'index.html', signIn: 'sign-in/index.html' } } },
  // The chat is imported on the first click. Without this, the dev server would find the
  // package at that moment and reload the page.
  optimizeDeps: { include: ['@tensorpass/aiconnect', '@tensorpass/aiconnect/callback', '@tensorpass/aiconnect-react'] },
})
