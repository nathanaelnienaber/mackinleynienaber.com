# mackinleynienaber.com

A portfolio website for Mackinley — showcasing sports, entrepreneurship, and community service.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Site structure

Inspired by [Paula Badosa's official site](https://badosapaula.com/en/), the homepage flows through:

- **Hero** — combined name headline
- **Next Events** — schedule (empty until you add dates)
- **Sports** — video + photo grid
- **About** — story section with video placeholder
- **Community** — charity-style projects section
- **Ventures** — roadside stand, Custom Kicks, sports cards
- **Fans** — community celebration
- **Q&A** — contact CTA

## Placeholder media

Stock photos and videos are wired in via **`src/data/placeholders.ts`** (Unsplash images + Mixkit videos). Replace those URLs with Mackinley's real photos and videos when ready.

## Updating content

All site copy lives in one file:

**`src/data/site-content.ts`**

- **nextEvents** — add upcoming games, meets, or tournaments
- **Sports** — update media labels and sport details
- **Ventures** — update each business venture
- **Community** — set `comingSoon: false` and add `accomplishments` when ready
- **socialLinks** — add real Instagram, TikTok, and X URLs

## Deploy

This is a [Next.js](https://nextjs.org) app, ready to deploy on [Vercel](https://vercel.com). Point `mackinleynienaber.com` to your Vercel project when ready.

```bash
npm run build
```
