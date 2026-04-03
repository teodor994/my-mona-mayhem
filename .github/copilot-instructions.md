# Project Guidelines

## Project Overview
- This repo is an Astro v5 starter for "Mona Mayhem", a GitHub contribution battle arena.
- Primary implementation areas are [src/pages/index.astro](src/pages/index.astro) and [src/pages/api/contributions/[username].ts](src/pages/api/contributions/%5Busername%5D.ts).
- Treat [workshop/](workshop/) as training material and ignore it unless the user explicitly asks to work on workshop content.

## Build and Dev Commands
- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Build production output: `npm run build`
- Preview production build: `npm run preview`

## Astro and TypeScript Best Practices
- Keep Astro pages in [src/pages/](src/pages/) and let file-based routing drive URLs.
- For API routes, use typed handlers with `APIRoute` from `astro`.
- Keep dynamic API routes non-prerendered when they depend on request-time data (`export const prerender = false`).
- Return explicit HTTP status codes and `Content-Type: application/json` for JSON APIs.
- Keep TypeScript strict and prefer explicit types over `any`.

## Architecture Notes
- The app runs in SSR mode with the Node adapter. See [astro.config.mjs](astro.config.mjs).
- Current API pattern example: [src/pages/api/contributions/[username].ts](src/pages/api/contributions/%5Busername%5D.ts).

## Link to Existing Docs
- For full project context and workshop framing, see [README.md](README.md).
- Localized docs exist at [README.es.md](README.es.md) and [README.pt_BR.md](README.pt_BR.md).
