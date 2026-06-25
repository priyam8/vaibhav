# PRD — Vaibhav Kundra Artist Universe

## Original Problem Statement
Build a cinematic, premium personal brand website for Indian singer/performer/songwriter Vaibhav Kundra. References: Apple event page + Travis Scott concert visuals + Spotify Wrapped + Awwwards storytelling. Dark luxury aesthetic, glassmorphism, soft neon (ember-amber) accents, scroll-triggered animations, ambient particles, premium editorial typography.

## Tech Stack (adapted to platform constraints)
- **Frontend:** React 19 + Tailwind + Framer Motion 11 + Shadcn UI + Sonner toasts
- **Backend:** FastAPI + Motor (async MongoDB)
- **DB:** MongoDB (user requested Neon Postgres; only MongoDB is supported on Emergent — communicated to user)

## User Personas
- **Event organizers / bookers** — need fast booking form for concerts, weddings, brand activations.
- **Brand managers** — looking for influencer/artist collaborations.
- **Fans** — discover music, videos, reels; social proof.
- **Press / Media** — quick access to discography, press kit, podcast appearances.

## Core Requirements (Static)
1. Cinematic hero with looping image montage + scroll-collapse parallax.
2. Horizontal-scroll Persona gallery (5 identities).
3. Music Universe — vinyl, waveform, Spotify + Apple links for 5 curated tracks.
4. Netflix-style Music Videos grid with hover blur.
5. Vertical Reels mock (Instagram-style snap scroll).
6. Podcast / press cards with animated waveforms.
7. Brand collaborations marquee + "Work with Vaibhav" CTA.
8. Performance timeline with alternating reveal.
9. Animated count-up social proof metrics.
10. **Booking form** → POSTs to `/api/bookings` (MongoDB) — Name, Email, Phone, Company, Event Type (Select), Budget (Select), Date (Shadcn Calendar), Location, Audience, Message + WhatsApp deeplink.
11. Fan community masonry wall.
12. Final cinematic CTA with crowd lights, 4 action buttons, particles.
13. SEO: meta tags + JSON-LD (Person, MusicGroup, LocalBusiness, FAQ schemas).

## Implemented (2025-12)
- Full backend at `/app/backend/server.py`:
  - `POST/GET /api/bookings` — persisted with UUID, ISO timestamps.
  - `POST/GET /api/fan-messages` — fan UGC submissions.
  - `GET /api/stats` — public counts.
- Full frontend single-page app with 14 sections + Navigation + Footer.
- Custom motion primitives: `MagneticButton`, `CountUp`, `Parallax`, `Reveal`, `Waveform`, `Particles`, `Tilt`.
- SEO schema (Person/MusicGroup/LocalBusiness/FAQPage) injected via `<script type=application/ld+json>`.
- Global grain + vignette overlays for cinematic feel.
- Backend tested at 100% (8/8 pytest) and frontend at ~95% (only minor toast-vs-native-validation polish, fixed).

## Prioritized Backlog
- **P1** Replace placeholder WhatsApp number (`+919999999999`) and management email with real contact info in `/app/frontend/src/lib/data.js`.
- **P1** Real photos of Vaibhav (currently a mix of cinematic stock + curated portraits). Drop into `data.js` arrays.
- **P2** Admin dashboard for viewing/managing booking submissions (deferred per user choice).
- **P2** Real Spotify/YouTube embeds (currently link out — could be `<iframe>` for in-page preview).
- **P2** Live tour-dates section pulling from a `tour_dates` collection.
- **P3** Newsletter signup + email notifications on new bookings (SendGrid/Resend).
- **P3** Analytics dashboard for engagement metrics.

## Next Action Items (immediate)
1. Provide real assets (photos/video clips of Vaibhav, real WhatsApp number, real management email) — drop into `/app/frontend/src/lib/data.js`.
2. Decide on tour dates source — static list vs. small admin CRUD.
