
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // SOLO DESARROLLO:
      // Redirige las solicitudes /api hacia ASP.NET Core.
      // En producción, configurar un proxy inverso en el servidor
      // para utilizar el mismo dominio para React y la API.
      '/api': {
        target: 'http://localhost:5260',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
