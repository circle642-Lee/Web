# CIRCLE PRODUCTION — Static Website V3 (Astro + Decap CMS)

This project is the V3 Astro static website for **CIRCLE PRODUCTION**, updated with the uploaded brand PNG logo, the `en Circle Portfolio 2026.pdf` homepage cover showcase, and all 6 portfolio works (with direct YouTube video playback links, inline player modal, and production storyboards) under **Works**.

## What's New in V3
- **Top-Left Brand PNG Logo**: Uses the transparent CIRCLE PRODUCTION PNG logo (`public/images/logo.png`) in the sticky header and footer, plus a matching red circle favicon (`public/favicon.png`).
- **2026 Portfolio Cover on Homepage**: Features the `en Circle Portfolio 2026.pdf` cover (`public/images/portfolio-cover-2026.jpg`) directly in the Homepage Hero alongside an atmospheric control-room backdrop.
- **Renamed to Works (`/#works`)**: Navigation, homepage section, services CTA, and Decap CMS collection renamed from *Selected Work* to **Works**, with category filter tabs (`All Works`, `Luxury Hotel`, `Fashion & Enterprise TVC`, `Corporate & Live`).
- **6 Real Portfolio Works + Playback Links**:
  1. **Marriott Bonvoy — Secret Concierge II: The Internship** (Luxury Hotel) — `https://youtu.be/ShfXSUXxCWI`
  2. **Jumeirah Guangzhou — Luxury Hospitality Brand Film** (Luxury Hotel) — `https://youtu.be/FmMp3ms-sjk`
  3. **BAPE BLACK — "A Bathing Ape" Fashion TVC** (Fashion TVC) — `https://youtu.be/JVSJ4C1jeNk`
  4. **WAC Lighting — Responsible Lighting Enterprise TVC** (Enterprise TVC) — `https://youtu.be/noi3pcp_j0g`
  5. **Executive & Corporate Interview Production** (Corporate Interview — production stills lightbox)
  6. **Global Summit & Hybrid Event Live Streaming** (IBM · Google Cloud · Visa — production stills lightbox)
- **Complete 2026 Company Profile**: Trusted Supplier bar (IBM, Google, Visa, Jumeirah Hotel, Marriott Hotel, Mercedes-Benz), 12+ on-set capabilities & MovieBird crane showcase, Founder Circle Li portrait & bio, and Contact section with WeChat Official Account & Instagram QR codes.

## Local Preview & Build
Requires Node.js 20+.

```bash
npm install
npm run dev
```

Build static output to `dist/`:

```bash
npm run build
```

## Cloudflare Pages Deployment & Decap CMS
1. Replace `OWNER/REPOSITORY` in `public/admin/config.yml` and `https://www.example.com` in `astro.config.mjs`.
2. Push to GitHub and connect to Cloudflare Pages (`Build command: npm run build`, `Build output directory: dist`).
3. Configure an OAuth provider (e.g., Decap Turbo or GitHub OAuth app) before enabling `/admin/`.
