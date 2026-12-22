# wasatchfitz.com

The Wasatch Custom Fitz website: a React + Vite + TypeScript single-page app styled with Tailwind CSS v4 and shadcn/ui, with animation from Motion. Hosted on AWS Amplify.

## Run it

```
npm i
npm run dev
```

## Scripts

| Command            | What it does                                                                                          |
| ------------------ | ----------------------------------------------------------------------------------------------------- |
| `npm run dev`      | Start the dev server                                                                                  |
| `npm run build`    | Type-check and build for production                                                                   |
| `npm run preview`  | Serve the production build locally                                                                    |
| `npm run lint`     | Lint, including accessibility checks (jsx-a11y)                                                       |
| `npm run test:e2e` | Playwright checks on the production build: pages load, 404, accessibility (axe), theme, section links |

## Pages

| Path                                                | Page                                                       |
| --------------------------------------------------- | ---------------------------------------------------------- |
| `/`                                                 | Home                                                       |
| `/calendar` (also `/book-appointment`, `/schedule`) | Booking calendar                                           |
| `/new-design`                                       | Redirects to `/` (the redesign was shared at this address) |
| `/component-showcase`                               | Internal UI component showcase (not indexed)               |

The showcase and calendar pages are lazy-loaded so they stay out of the main bundle.

## Things worth knowing

- **Theme:** light and dark mode. The choice is saved in `localStorage` under `color`, and an inline script in `index.html` applies it before first paint to avoid a flash. With nothing saved it defaults to light.
- **Link previews and icons:** Open Graph tags, the preview image (`public/og-preview.jpg`), tab icons and the Slack tile live in `index.html` and `public/`. Business structured data (JSON-LD), `robots.txt` and `sitemap.xml` are there too.
- **Images:** photos in `src/assets/images` are WebP. `vite-imagetools` makes responsive sizes (`photo.webp?w=640;1280&format=webp&as=srcset`) and `vite-plugin-image-optimizer` compresses PNG and JPG at build time.
- **Fonts:** Inter and Source Serif 4 are self-hosted through `@fontsource-variable`.
- **Hosting headers:** `customHttp.yml` sets security headers and long caching for hashed files on Amplify. It does not touch DNS or email.
- **Analytics:** Google Analytics runs only when `VITE_GOOGLE_ANALYTICS_ID` is set.
