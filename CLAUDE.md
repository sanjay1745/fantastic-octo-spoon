# Stoik Gym website

Marketing site for **Stoik Gym**, a premium boutique gym in Roseville, CA. Static React site on GitHub Pages.

## Goals (priority order)
1. Convert visitors into free tours / trial signups and membership joins.
2. Make Stoik Gym feel like *the* premium gym in the area.
3. Fast and great on mobile. Most traffic comes from Instagram and Meta ads on phones. Target: Lighthouse 90+ on mobile.
4. Built to scale. A new location means adding data, not building new pages.

## Brand rules (non-negotiable)
- **Naming:** always write "Stoik Gym" (or "Stoik" for short) in copy, page titles, meta tags and alt text. Never write "STOIK" in all caps as text. The only exception is the logo artwork itself. Don't produce all caps with CSS `text-transform` on the brand name either.
  - Eyebrow labels ("THE GYM", "COACHING") are uppercase styling labels and must never contain the brand name.
- **Ethos / tagline:** "Be Stoik."
- **Positioning:** we sell culture, community and premium coaching/results. We never compete on size or price.
- **The gym is the brand, not Jeremy.** Founder Jeremy Buendia (title on site: "4x Men's Physique Olympia Champion") promotes it, but most coaching is done by the coaching team. Don't build pages around him.
- **Logos:** never redraw, recreate or retype the logo. Use the official artwork only.
  - Vector SVGs, extracted from the `.ai` files in `/logos`, live in `src/assets/brand/` (`wordmark.svg`, `icon.svg`, `emblem.svg`). They use `fill="currentColor"`. Render them with `<Logo variant=… />`.
  - Nav: `wordmark` · Footer / large brand moments: `emblem` (bolt + stacked wordmark) · Favicon / app icon: `icon` on a black square.
  - `npm run brand` regenerates `public/favicon.svg`, `public/apple-touch-icon.png`, `public/favicon-32.png`, `public/brand/icon-512.png` and `public/brand/og-default.jpg` from those SVGs.
  - PNG-only for now: `TEAMSTOIK_LOGO_WHITE.png` (coaching contexts) and `Full Skelcore Logo (White).png` (equipment section), plus `STOIK CHALLENGE LOGO.png` (the 42-Day Challenge logo, /challenge hero).
- **Copy tone:** direct, disciplined, premium. Short declarative lines. No hype words ("ultimate", "beast mode", "insane", "next level").

## Visual direction
- Near-black backgrounds, white type, silver for secondary details.
- **Red is rare and intentional:** key CTAs (Join Now), small highlights, hover/focus states. Never a section or page background.
- Floating, rounded, pill-shaped sticky nav with "Join Now" always visible (including on mobile).
- Big, confident display type. Small, tracked, all-caps eyebrow labels above section headings.
- Signature moment: a large statement paragraph whose words light up as you scroll.
- Rounded photo cards with labels. Images fade/blur in on scroll.
- Full-bleed photography and video. Until real media is supplied, use clearly marked placeholders. No stock fitness clichés.
- Motion is smooth and restrained. **Every animation must respect `prefers-reduced-motion`** (show the final state instantly).
- Inspiration is in `/inspo` (officialalphaland.com, skelcore.com). Take the feel, not the layouts. Never copy them.

## Tech constraints
- Vite + React + TypeScript, ESLint. Static only, **no backend**.
- Hosting: GitHub Pages, deployed by a GitHub Actions workflow on push to `main`.
- **Base path is one setting:** `site.config.ts` (`origin`, `base`). Currently `/fantastic-octo-spoon/`. It switches to `/` (plus a `public/CNAME`) when stoikgym.com is connected. Never hard-code the base path; use `asset()`, `absoluteUrl()` and `basename` from `src/lib/url.ts`.
- **Routing + pre-rendering:** React Router (`BrowserRouter`) with real URLs. `npm run build` also runs an SSR build plus `scripts/prerender.mjs`, which writes static HTML for every route in `src/routes.tsx` (with per-page head tags), and also `404.html`, `sitemap.xml` and `robots.txt`. Components must not touch `window`/`document` during render, only in effects.
- Page titles and descriptions live in `src/routes.tsx` (`meta`). JSON-LD builders are in `src/seo/head.ts`.
- **Shop is not a page.** "Shop" in the nav/footer links straight to the Shopify store (`site.shopUrl`). `/shop` exists only as a redirect (meta refresh, noindex, not in the sitemap).
- Location-specific facility content (carousel photos, highlight sections) lives in `src/data/facilities.ts`, keyed by location slug.
- "Join Now" → ClubLifePro signup. The URL lives in data (per location), never inline in components.
- **Analytics:** Google Analytics 4 (`site.gaMeasurementId`; null turns it off) and the Google Ads tag (`site.googleAds`, one shared gtag script). `tour_click`, `join_click` and `consult_click` also send the Google Ads "Website lead" conversion (`LEAD_EVENTS`). `src/lib/analytics.ts` loads gtag after page load and sends named click events (`tour_click`, `join_click`, `consult_click`, `punch_card_click`, `shop_click`, `phone_click`, `email_click`, `directions_click`, `social_click`, `story_open`) from one delegated listener that classifies links by destination, with `placement` (nav / hero / footer / section heading id). New CTAs are covered automatically if their URL lives in data. Dev logs events to the console instead of sending. Visitors sending Global Privacy Control are not tracked.
- **Seasonal theme:** `src/data/season.ts` → `activeSeason` (`'black-friday'`, `'holiday'` or `null` for the everyday site). It drives the promo strip above the nav (`SeasonStrip`; messages come from `src/data/strip.ts`: announcements first, then the season's offer; several take turns every 6s, and an `until` time hides one in the browser), the home hero copy (with CSS snowfall), a red gift bow on the nav pill (`Bow`), the featured plan badge, the home `Gifts` section, and a promo popup (`PromoPopup`, `popup` in season data: opens once per visitor per season after 6s or a scroll, never on /privacy; sends `promo_popup_view`, and its links report `placement: promo_popup`). Static site: the season changes only when that value changes and the site redeploys. Seasonal offers must match real pricing in data. The pre-holiday site is tagged `site-v1-pre-holiday`.
- **Challenge waitlist:** `/challenge` (data in `src/data/challenge.ts`: dates `registrationOpens` / `starts`, and `levels` highest first: One-on-One with Jeremy, Elite, Ascend, Discipline, Foundation; each includes the one below. Levels show side by side as a checkmark comparison (`features`). The first 50 members at Discipline and above get free 6-week access to the gym (`membershipOffer`, tagged on each of those levels) (new members only; callout under the form heading, footnote at the bottom). **No challenge prices on the site**; they're on stoikchallenge.com). `WaitlistForm` posts name, email, phone (E.164) and a consent record (exact wording, SMS yes/no, timestamp, page) to a GoHighLevel inbound webhook (`challenge.waitlistWebhookUrl`, form-encoded, `no-cors`). SMS consent is a separate, unchecked, optional checkbox (TCPA/CTIA), with a California notice at collection and the text message terms at `/privacy#privacy-sms`. Keep that wording and the privacy policy in sync. A sign-up sends `waitlist_signup`, which counts as a Google Ads lead. The waitlist incentive (`earlyAccess`): waitlist members get the registration link a few hours before it opens to everyone; it's advertised in the strip, hero, form card, after the levels, the closing button and the thank-you message.
- **Privacy policy:** `/privacy`, content in `src/data/privacy.ts`, linked quietly in the footer's bottom line. Update it whenever tracking or third-party services change (e.g. adding the Meta Pixel). Not yet reviewed by legal counsel.
- SEO: per-page title/description (titles carry the local search terms, e.g. "Gym Memberships in Roseville, CA"), `sitemap.xml`, `robots.txt`.
  - Google Search Console is verified (URL prefix https://stoikgym.com/) by `public/google5246a5059339340c.html`. Never delete it.
  - `/personal-training` is the landing page for "personal trainer Roseville" (H1 "Personal trainers in Roseville.", FAQs tagged `personal-training`, a Service JSON-LD with `areaServed` from the location's `nearby` cities). `/coaching` is titled for online coaching and contest prep so the two pages don't compete for the same search. Coach bio pages are the next step.
  - Share images: `npm run og` (`scripts/og-images.mjs`) writes `public/og/<page>.jpg` (a site photo plus the emblem); `image` in route meta picks one.
  - JSON-LD (`src/seo/head.ts`): WebSite, Organization and HealthClub on home; BreadcrumbList on every page; coaching Services and the team as Person on /coaching (no coaching prices); an OfferCatalog of plan prices on /memberships.
  - Old Wix addresses (`src/data/redirects.ts`) are pre-rendered forwarding pages: meta refresh with canonical set to the destination, left out of the sitemap. Add new ones as Search Console reports 404s.
- Performance: responsive, lazy-loaded images (AVIF/WebP), compressed hero video with a poster image, self-hosted fonts, no heavy libraries.
- Accessibility: semantic HTML, real alt text, full keyboard navigation, visible focus states, WCAG AA contrast.

## Fonts
- Display: Archivo Variable at `font-stretch: 125%` (expanded). Body: Inter Variable. Both self-hosted via @fontsource.
- **Ringold Sans is intentionally not used yet.** It is caps-only, so "Stoik Gym" would render as STOIK GYM (violates the naming rule), and it is licensed through Adobe Fonts (web use requires an Adobe Fonts web project, not self-hosting the .otf). Waiting on the owner's decision.

## Where things live
- `src/data/`: **all business info** as typed data: locations (address, hours, phone, geo, join URL, status), memberships/pricing, coaches, FAQs, stats, testimonials, site-wide info (socials, email, shop URL). Components read from here; never hard-code prices, hours, addresses or names in components.
- **Media pipeline:** full-res originals go in `/media` (git-ignored, often 20 MB+ each). `scripts/media.config.mjs` maps originals (or a still at time `t` from a video) to slot names. `npm run media` writes `public/media/<slot>-{480,800,1200,1800}.{avif,webp}` plus the hero loops (`hero-1080.mp4`, `hero-720x1280.mp4`, muted). Video needs ffmpeg on PATH or `FFMPEG=/path/to/ffmpeg`. Then set `src: 'media/<slot>'` in `src/data/media.ts` / `coaches.ts`; `focus` sets the crop. Never commit originals.
- **3D floor tour (The Gym hero):** a Gaussian splat built from drone footage. Pipeline: ffmpeg frames → COLMAP poses (`colmap` via Homebrew; workspace `media/_drone-3d/`, git-ignored) → Brush training (`.ply`) → `scripts/splat-to-ksplat.mjs` → `public/media/3d/<slug>.ksplat` (~24 MB). Config (scene, up vector, start view, jump-to spots from COLMAP camera poses) lives in `facilities.ts` → `tour3d`. The viewer (`FloorTourViewer`, three.js + @mkkellogg/gaussian-splats-3d) is lazy-loaded only when a visitor taps "Explore in 3D". Shared-memory sorting stays off (GitHub Pages can't send COOP/COEP headers). Camera is clamped to the drone's flight band and the room (`tour3d.bounds`); `scripts/tour-from-colmap.mjs` derives up/bounds/spots from a COLMAP model. **Currently off (`tour3d.enabled: false`)**: the reconstruction still ghosts. The drone video is an edited montage of short clips, which reconstructs poorly; one slow continuous flight with mirrors covered is the likely fix.
- `public/brand/`: generated icon/OG images (see Logos above).
- Styles: `src/styles/tokens.css` (all design tokens) and `base.css`. Components use CSS Modules next to the component. Add `data-reveal` to any element to fade/blur it in on scroll.
- `/logos`: source logo files (committed). Some vector files contain the white and black versions in one file, so split or crop them before use.
- `/inspo`: inspiration screenshots, git-ignored (local only). Never imported by the app.

## Business facts (source of truth is `src/data/`)
- Address: 1105 Roseville Square, Roseville, CA 95678 (same plaza as Trader Joe's). About 6,000 sq ft.
- Hours: 5am–11pm weekdays, 6am–10pm weekends. Holiday hours may vary.
- Phone 916-306-1697 · support@stoikgym.com · Instagram & TikTok @stoik.gyms
- Apparel: Shopify at https://stoikathletix.com/
- Age: **always market Stoik Gym as an 18+ gym.** 16–17 year olds are allowed only after an interview with Jeremy and must maintain a 3.0 GPA. Mention this only where relevant (e.g. an FAQ answer), never as a headline.
- Primary lead CTA is a **free tour** (not a free trial). The booking URL will be supplied later. Until then it lives as one placeholder value in `src/data/site.ts`.
- Pricing:
  - **Every membership is full access**, including the recovery room (infrared sauna, 2 cold plunges, leg compression sleeves). Full access used to be a separate $199/mo plan.
  - Full Access (was "Standard"): $109/mo on a 12-month contract, shown as cut from $199. Badge: "Best value". Or $129/mo month-to-month with no contract.
  - Family Full Access: $179/mo for up to 3 people, shown as cut from $379, plus $30/mo for each additional person.
  - Student / first responder: $79/mo, month-to-month. Status is verified at sign-up or on the first visit.
  - Card order: Full Access, Family Full Access, Month-to-Month, Student & First Responder.
  - Enrollment fee: $69 on every membership (`enrollmentFee`).
  - Holiday sale, through December 31, 2026 (`season.ts` → `promo`): $0 enrollment on every membership; Full Access is the only plan with a first-month deal, $50 for month one, then $109/mo. The same membership offer ran for Black Friday 2026 (ended). On January 1, set `activeSeason` to null.
  - The 10-visit punch card is $79 for now (normally $110), with no set end date (`passPrices`; `seasonalPass()` applies it everywhere a pass price shows). It is tied to the season, so turning the season off returns it to $110.
  - Day pass: $25, sold in person at the club only (no online purchase).
  - 10-visit punch card: $110 for 10 gym visits, never expires. Sold online (Peak Payment link in data) or at the club. Position it as the better-value alternative to day passes.
- Coaching (PT and online): **no prices on the site.** Pricing is given at a consultation, so coaching CTAs are "Book a consultation".
- Coaching team (each gets a profile card/spotlight): Cinthia Beltran, Michael Lopez, Mel Renee, Stephanie Pleasas, Logan Frushour, Tyler Brey, Kevin Zaragoza, Alan Smith. Coaches with a bio (`profile` in `src/data/coaches.ts`, in their own words) get a page at `/coaches/<slug>` (add an `og-images.mjs` entry for its share image). Alan has one; the other bios are still to come.
- More locations are coming.

## Working conventions
- Commit in small, clearly described steps.
- Check new UI at phone width first (about 390px).
- Run `npm run lint` and `npm run build` before committing.
