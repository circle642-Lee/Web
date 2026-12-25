# CIRCLE PRODUCTION — Static Website V4 (Astro + Decap CMS)

Production domain: **https://circleproduction.cc**
GitHub repository: **https://github.com/circle642-Lee/Web**

## What's New in V4 (Upgraded from V3)
- **Updated Homepage Hero Copy**:
  - Headline: `Visual stories. Turned into reality.`
  - Introduction: `CIRCLE PRODUCTION is a trilingual, full-service production house crafting cross-time-zone commercial films, luxury hospitality narratives, live event productions, and AIGC — bridging Asia and the global stage.`
- **Streamlined Top Navigation**:
  - `Contact` button styled with the red accent border (`nav-cta`), and duplicate `Start a Project` button removed.
- **Streamlined Works Cards (`/#works`)**:
  - Film & TVC works display only a single `▶ Watch Video` button linking directly to the video playback URL.
  - `Executive & Corporate Interview Production` and `Global Summit & Hybrid Event Live Streaming` display their cover and project introduction only, with no action buttons or links.
- **Direct Services Page (`/services/`)**:
  - Removed the introductory hero section; opens directly into the 5 core service categories (`01`–`05`) with a single red `Discuss a Project` CTA button linking to `/#contact`.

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
