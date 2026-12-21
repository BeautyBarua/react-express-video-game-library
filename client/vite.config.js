import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            "/games": "http://localhost:8888",
            "/platforms": "http://localhost:8888",
            "/years": "http://localhost:8888"
        }
    }
})
