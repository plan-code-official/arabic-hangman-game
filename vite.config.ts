import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    imagetools({
      defaultDirectives: (url) => {
        if (/\.(png|jpe?g)$/i.test(url.pathname)) {
          const isBg = /BG\.jpe?g$/i.test(url.pathname);
          const isSprite = /1m\.png$/i.test(url.pathname);
          return new URLSearchParams({
            format: 'webp',
            quality: '82',
            w: isBg ? '1600' : isSprite ? '512' : '1280',
            withoutEnlargement: 'true',
          });
        }
        return new URLSearchParams();
      },
    }),
  ],
})
