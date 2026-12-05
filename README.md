# Smile Avenue Dental Care — Astro Website

A premium multi-page dentist website built with [Astro](https://astro.build) for a local
clinic in Dhaka, Bangladesh. All content is fictional placeholder content — swap in real
details before going live.

**Live demo:** https://imrankhansaami.github.io/astro-dentist-website/

Deploys automatically to GitHub Pages on every push to `main` (`.github/workflows/deploy.yml`).

## Features

- **Bilingual (EN / বাংলা)** — instant language toggle in the header, choice remembered in `localStorage`
- **Multi-page** — Home, About, Services & Pricing, Gallery, Contact
- **Appointment booking form** — composes a pre-filled WhatsApp message (no backend needed)
- **Floating WhatsApp button** — with language-aware pre-filled greeting
- **Google Map embed**, patient testimonials, transparent BDT (৳) pricing table
- Dark premium design, reveal-on-scroll animations, responsive, SEO meta tags

## Commands

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Install dependencies                         |
| `npm run dev`     | Start local dev server at `localhost:4321`   |
| `npm run build`   | Build the production site to `./dist/`       |
| `npm run preview` | Preview the production build locally         |

## Replace the placeholders

Everything the client would change lives in two files:

- `src/data/site.js` — clinic name, phone, WhatsApp number, email, address, map location
- `src/i18n/dictionary.js` — every English and Bangla string on the site (prices, doctor bios, testimonials, opening hours…)

Images live in `public/images/` — replace with real clinic photos (keep the same
file names and nothing else needs to change).

## Structure

```
src/
├── components/   # Header, Footer, PricingTable, Testimonials, Icon…
├── data/         # site.js — clinic contact details
├── i18n/         # dictionary.js — all EN/BN strings
├── layouts/      # Layout.astro — head, header, footer, scripts
├── pages/        # index, about, services, gallery, contact
├── scripts/      # lang.js — language toggle + reveal animations
└── styles/       # global.css — dark premium theme
```
