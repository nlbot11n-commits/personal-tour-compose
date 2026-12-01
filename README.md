# Personal Tour Composer

A personal tour/event management and banner-composition website.

## Project roadmap

### Day 1 — Foundation
- Public tour page
- Admin dashboard
- Tour editing
- Basic banner composer
- Local browser storage

### Day 2 — Database
- Cloudflare D1
- Tour API
- Persistent tour information

### Day 3 — Banner system
- Image upload
- Banner library
- Reusable photos
- Saved banner records

### Day 4 — Advanced banner editor
- Better layouts
- Text positioning
- Font controls
- Overlay controls
- Improved preview

### Day 5 — Authentication
- Private dashboard
- Admin login
- Protected API routes

### Day 6 — Public website
- Live D1 data
- Current banner
- Mobile optimization
- Public API

### Day 7 — Final polish
- Error handling
- Loading states
- Backup/export
- Deployment cleanup

## Current architecture

Frontend:
- HTML
- CSS
- Vanilla JavaScript

Backend:
- Cloudflare Workers

Database:
- Cloudflare D1

Image storage:
- Cloudflare R2

Repository:
- GitHub

## Important

The current frontend uses localStorage so the project can be developed and tested before Cloudflare D1/R2 are connected.

Do not treat the current localStorage dashboard as secure authentication. Authentication is part of Day 5.

## Local testing

You can open `index.html` and `admin.html` in a browser for basic UI testing. For the most reliable browser behavior, use a local development server or deploy through Cloudflare Pages.

## Cloudflare

The `worker.js`, `wrangler.toml`, and `database/schema.sql` files are prepared for the later Cloudflare stages. D1/R2 bindings are intentionally not filled with fake IDs.
