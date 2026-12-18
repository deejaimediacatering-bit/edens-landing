# Eden's Landing — Astro website

A rebuild of edenslandingmullumbimby.com.au in [Astro](https://astro.build), keeping the original colours (cream, linen, sage, forest green, terracotta), fonts (Cinzel, Tinos, Cormorant Garamond, Instrument Sans) and all the page content.

## Getting started

You need [Node.js](https://nodejs.org) 18.20 or newer.

```bash
npm install        # once
npm run dev        # live preview at http://localhost:4321
npm run build      # makes the finished site in /dist
```

## Where things live

| What you want to change | File |
|---|---|
| Phone, email, address, hours, socials, team bios, reviews, recipes, image list | `src/data/site.ts` ← **most edits happen here** |
| Colours & fonts | `src/styles/global.css` (top of file) |
| Menu links | `nav` in `src/data/site.ts` |
| A page's wording/layout | `src/pages/<page>.astro` |
| Header / footer / reviews / sign-up box | `src/components/` |

Pages: `/` home, `/about`, `/who-we-are` (Our Story), `/what-we-believe`, `/recipes`, `/blog`, `/contact`.

## Adding a blog post

Add a Markdown file to `src/content/blog/`, e.g. `mango-season.md`:

```md
---
title: "Mango season is here"
description: "One-line summary shown on the blog page."
date: 2027-01-10
image: "/images/mangoes.jpg"   # optional, put the photo in /public/images
---

Your post text here.
```

The example post in that folder is set to `draft: true`, so it is hidden.

## Images

Right now photos load from the old site's image host. Before you cancel the old site:

1. Run `npm run images` — downloads every photo into `public/images/`.
2. In `src/data/site.ts`, set `USE_LOCAL_IMAGES = true`.

New photos: drop them in `public/images/` and reference them as `/images/name.jpg`.

## Forms (6% off sign-up + contact)

- **Netlify hosting:** works as-is (Netlify Forms picks them up). Submissions appear in your Netlify dashboard.
- **Anywhere else:** make a free form at formspree.io and paste its URL into `formEndpoint` in `src/data/site.ts`.

## Going live

Easiest: push this folder to GitHub, then import it on Netlify or Vercel (build command `npm run build`, output folder `dist`). Point the domain there when you're happy. `/blogdfc60b82` (old blog address) redirects to `/blog`.

## Things to check

- **Jess** — her snack/hobbies/"I love…" answers were copied from Grace on the old site; update them in `site.ts`.
- **Ricky** — had no photo on the old About page, so she shows a placeholder tile. Add `photo: '/images/ricky.jpg'` once you have one.
- The old blog only had template filler posts, so they weren't carried over.
- Small typos fixed along the way ("ora travelling", "turnin into").
