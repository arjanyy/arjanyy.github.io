import { defineConfig } from 'vite'

export default defineConfig({
  publicDir: false,
  build: {
    outDir: 'bundle',
    assetsDir: 'assets',
    rollupOptions: { input: 'src/index.html' },
  },
})
