# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Stained Fruit — marketing website for a creative design & marketing agency based in Accra, Ghana. Built with Nuxt 4, deployed to Cloudflare Workers.

## Commands

```bash
npm run dev       # Start dev server (http://localhost:3000)
npm run build     # Production build (Cloudflare Workers preset)
npm run deploy    # Build and deploy to Cloudflare Workers
npm run preview   # Build and preview with wrangler dev
```

`www.stainedfruit.com` 301-redirects to `stainedfruit.com` via `server/middleware/www-redirect.ts`.

No test framework is configured. No linter is configured.

## Architecture

This is a Nuxt 4 app using the `app/` directory structure. All source code lives under `app/`.

### Templates

All Vue templates use **Pug** (not HTML). The `vite-plugin-pug` dev dependency enables this. Every `<template>` block must use `lang="pug"`.

### Styling

- Tailwind CSS v4 via `@nuxtjs/tailwindcss` — config is in `app/assets/css/tailwind.css` using `@theme` directives
- Brand colors: `brand-accent`, `brand-yellow`, `brand-tan`, `brand-black`
- Custom font utilities: `font-outfit`, `font-manrope`; body defaults to Jost (loaded via `@nuxt/fonts`)

### Client Plugins

- **GSAP** (`gsap.client.ts`): Provides `$gsap`, `$ScrollTrigger`, `$SplitText` via `useNuxtApp()`. Used for scroll-driven animations.
- **Lenis** (`lenis.client.ts`): Smooth scroll. Provides `$lenis`. Navigation overlay stops/starts Lenis.

### Routing

- Service pages use dynamic route `pages/services/[slug].vue`, resolved against the `slug` field in `assets/data.ts`
- Photography packages at `pages/photography/packages.vue` — static packages from `assets/data.ts`, each CTA links to `/contact`
- `router.options.ts` forces instant scroll-to-top on navigation
- Footer is hidden on the homepage (see `app.vue`)

### Data

Static content lives in `app/assets/data.ts`: services (with slugs, descriptions, images), photography packages and tabs, about page values/approach/stats, FAQ accordion, reviews, and footer links.

### Environment Variables

None required at runtime.
