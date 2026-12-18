import { defineConfig } from "@vite-pwa/assets-generator/config"

// Makes the favicon.ico and the iPhone home-screen icon from icons/snowman.png.
// Run `npm run generate-icons`; it copies the two results into public/.
export default defineConfig({
  preset: {
    // Only the .ico fallback; the PNG tab icons in public/ are managed by hand
    transparent: { sizes: [], favicons: [[48, "favicon.ico"]], padding: 0.05 },
    maskable: { sizes: [] },
    // White background so the orange snowman is clear on the iPhone home screen
    apple: { sizes: [180], padding: 0.12, resizeOptions: { background: "white", fit: "contain" } },
  },
  images: ["icons/snowman.png"],
})
