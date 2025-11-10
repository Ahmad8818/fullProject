import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
  build: {
    outDir: 'dist',
    rollupOptions: {
      external: [], // ensures all imports are bundled
    },
    chunkSizeWarningLimit: 1600, // optional: silences large chunk warnings
  },
})
