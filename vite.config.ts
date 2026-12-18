import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import path from "path"
import tailwindcss from "@tailwindcss/vite"
import { imagetools } from "vite-imagetools"
import { ViteImageOptimizer } from "vite-plugin-image-optimizer"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Lets a photo be imported at several widths (e.g. "photo.webp?w=640;1280&format=webp&as=srcset")
    imagetools(),
    // Compresses PNG and JPG files at build time. WebP is skipped so existing WebP files are not re-encoded.
    ViteImageOptimizer({ test: /\.(jpe?g|png)$/i }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
