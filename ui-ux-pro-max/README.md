# TransactFlow — Landing Page

Real-time transaction monitoring and analytics SaaS landing page.

## Project Structure

```
ui-ux-pro-max/
├── index.html      # Landing page (standalone HTML + CSS + JS)
├── robots.txt      # SEO — search engine crawl rules
├── sitemap.xml     # SEO — sitemap for search engines
└── README.md       # This file
```

## How to View

Open `index.html` in any browser (double-click or drag into browser). No build tools or server required — it is fully self-contained.

## SEO

- Meta tags for description, keywords, Open Graph, and Twitter Card
- JSON-LD structured data (SoftwareApplication schema)
- `robots.txt` allows all crawlers, points to sitemap
- `sitemap.xml` lists the root URL

To deploy, upload all files to your web server. Update the canonical URL and sitemap paths from `https://transactflow.io/` to your actual domain.

## Sections

| Section | Description |
|---|---|
| Hero | Headline, live transaction ticker, CTA buttons |
| Metrics Bar | Key stats (processed volume, uptime, txns/min, settlement) |
| Logo Cloud | Social proof — trusted payment brands |
| Features | 6 feature cards (live feed, analytics, alerts, fraud, reconciliation, API) |
| How It Works | 3-step process |
| Live Demo | Real-time transaction table with simulated data |
| Testimonials | 3 customer quotes |
| Pricing | 3 tiers (Starter $0, Professional $49, Enterprise $199) |
| CTA | Final call-to-action |
| Footer | Links and copyright |

## Customization

- **Branding**: Replace `TransactFlow` text and update the accent color (`--accent` and `--accent2` CSS variables in `<style>`)
- **Content**: Edit text directly in `index.html`
- **Domain**: Replace `https://transactflow.io/` in `robots.txt` and `sitemap.xml`
- **Pricing**: Update prices and feature lists in the `.pricing-card` blocks
