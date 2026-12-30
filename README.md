# Kayu cakes — Premium UK Ice Cream Cake Website

A modern, responsive, SEO-friendly catalogue website for a premium UK ice cream cake business. Built with Next.js, Tailwind CSS, and data from `cakes_data_full.csv`.

## Features

- **363+ cakes** imported from CSV with auto-inferred occasion, design, flavour, and shape
- **Showcase catalogue** — no e-commerce checkout; WhatsApp enquiry on every page
- **Category browsing** — By Occasion, By Design, By Flavour
- **Search & filters** — filter cakes by occasion, design, flavour, and shape
- **Admin panel** — add, edit, and delete cakes at `/admin`
- **SEO** — meta tags, Open Graph, sitemap, robots.txt, structured data
- **Responsive** — mobile-first design with premium lavender/purple theme

## Getting Started

```bash
cd ice-cream-cakes
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Copy `.env.local` and update:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Your production URL |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp number (UK, no +) |
| `ADMIN_PASSWORD` | Password for `/admin` panel |

## Re-import CSV Data

If you update `cakes_data_full.csv` in the project root:

```bash
node scripts/import-csv.mjs
```

## Admin Panel

Visit `/admin` and sign in with your `ADMIN_PASSWORD` to:

- Add new cakes with multiple image URLs
- Edit existing cakes
- Delete cakes
- Toggle featured and availability

## Pages

| Page | Route |
|------|-------|
| Home | `/` |
| Cake Collection | `/cakes` |
| Cake Detail | `/cakes/[slug]` |
| By Occasion | `/occasion`, `/occasion/[slug]` |
| By Design | `/design`, `/design/[slug]` |
| By Flavour | `/flavour`, `/flavour/[slug]` |
| Gallery | `/gallery` |
| Custom Cakes | `/custom-cakes` |
| About | `/about` |
| FAQ | `/faq` |
| Testimonials | `/testimonials` |
| Blog | `/blog`, `/blog/[slug]` |
| Contact | `/contact` |
| Admin | `/admin` |

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- JSON data store (upgradeable to PostgreSQL)
- PapaParse for CSV import

## Production Build

```bash
npm run build
npm start
```
