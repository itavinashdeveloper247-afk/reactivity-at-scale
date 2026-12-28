import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],
  server: { port: 5181, strictPort: true },
  preview: { port: 5181, strictPort: true },
})
