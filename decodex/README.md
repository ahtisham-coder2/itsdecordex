# DecodeX

Personal creator / technology website for **DecodeX** by Muhammad Ahtisham Mukhtar (@itsdecordex).

## Stack

- HTML5
- Modern CSS3 (design tokens, dark/light themes)
- Vanilla JavaScript (ES6+)


## Structure

```
decodex/
├── index.html          # Homepage
├── css/                # variables, base, layout, components
├── js/app.js           # Theme, nav, search, finder, contact
├── data/               # phones.js, videos.js (easy to extend)
├── assets/images/      # Character mascot
├── pages/              # about, reviews, finder, videos, contact, etc.
├── robots.txt
└── sitemap.xml
```

## Features

- Dark / light theme (localStorage + prefers-color-scheme)
- Responsive header + mobile menu
- Hero with DecodeX character
- Video carousel (TikTok-style cards)
- Phone reviews + full detail view
- Phone Finder (criteria + budget scoring)
- Phone Compare (two devices)
- Global search (Ctrl/Cmd+K)
- Contact form (mailto fallback + integration point)
- Favourites via localStorage
- Accessibility: focus states, ARIA, reduced motion
- SEO: meta, OG, JSON-LD, sitemap, robots

## Deploy (Vercel)

The production site is hosted at `https://itsdecordex.vercel.app/`.

1. Keep the `decodex/` folder as the configured Vercel Root Directory.
2. Deploy the connected GitHub repository from the `main` branch.
3. Keep canonical URLs, `robots.txt`, and `sitemap.xml` aligned with the production domain.

## Extend content

- Phones: edit `data/phones.js`
- Videos: edit `data/videos.js`
- Add pages under `pages/` and link in the header/footer

## Contact

- Email: itsdecordex@gmail.com
- TikTok / Instagram / YouTube: @itsdecordex
