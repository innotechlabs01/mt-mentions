# MT Whitelabel LLC — Corporate Website

Corporate website for MT Whitelabel LLC, a nutraceutical manufacturing and packaging company.

## Tech Stack

- **Framework:** Next.js 16
- **Language:** TypeScript
- **Styling:** CSS (globals.css)
- **Icons:** Lucide React
- **Images:** Next/Image (unoptimized)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Lint

```bash
npm run lint
```

## Project Structure

```
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout & SEO metadata
│   └── page.tsx          # Homepage
├── components/
│   ├── QuoteModal.tsx     # Quote request modal
│   ├── SiteHeader.tsx     # Navigation header
│   └── ScrollObserver.tsx # Scroll animations
├── public/
│   ├── sections/         # Images
│   ├── robots.txt        # Crawler rules
│   └── sitemap.xml       # Sitemap for search engines
└── package.json
```

## SEO

- Metadata in `layout.tsx` (title, description, Open Graph, robots)
- JSON-LD structured data in `page.tsx` (Organization schema)
- `public/robots.txt` and `public/sitemap.xml`
