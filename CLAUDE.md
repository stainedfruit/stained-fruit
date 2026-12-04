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

### Wix Bookings Integration

Photography booking flow uses the Wix SDK:
- `useWixClient` — singleton Wix client authenticated via `NUXT_PUBLIC_WIX_CLIENT_ID`
- `useBooking` — composable for fetching availability and creating bookings against Wix Bookings API
- Booking calendar page: `pages/photography/booking-calendar/[slug].vue`

### Routing

- Service pages use dynamic route `pages/services/[slug].vue` resolved against slugs from `assets/data.ts`
- Photography packages at `pages/photography/packages.vue`
- `router.options.ts` forces instant scroll-to-top on navigation
- Footer is hidden on homepage and booking calendar pages (see `app.vue`)

### Data

Static content (FAQ accordion, reviews, services list, footer links) lives in `app/assets/data.ts`. Services are defined here with their slugs, descriptions, and images.

### Environment Variables

- `NUXT_PUBLIC_WIX_CLIENT_ID` — required for Wix Bookings functionality
