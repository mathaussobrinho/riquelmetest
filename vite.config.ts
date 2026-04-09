import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  /** Produção: GitHub Pages em https://usuario.github.io/riquelmetest/ */
  base: command === 'build' ? '/riquelmetest/' : '/',
  build: {
    chunkSizeWarningLimit: 950,
  },
}))
