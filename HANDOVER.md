# JDH Gas — project handover

Everything a new session needs to pick this up cold. Written 15 July 2026.

Read this first, then `AGENTS.md`. Deeper reference lives in `design-system/`,
`seo/` and `website-plan/` — this doc points at them rather than repeating them.

---

## 1. The business

**JDH Gas Services** — Jamie Hannah, a sole-trader **Gas Safe registered engineer
(reg. 977838)** based in **Burgess Hill, West Sussex**. Homeowners + landlords.

- Services: boiler servicing (**from £109 shown**, Jamie 14 Dec 2026: in-depth service £109, 1 to 1.5 hours, or full
  strip-down £139, 1.5 to 2.5 hours; "from £109" leads and the strip-down shows £139; he is not VAT registered), landlord gas
  safety certificates (CP12), boiler & heating repairs, boiler/heating
  installation, gas hob & cooker installs.
- Phone **01444 670 101** (office landline, the main number since 20 Nov 2026: every call
  button, the schema and the NAP). The mobile **07544 063330** is now the backup, shown
  quietly on `/contact` and in the footer only, and stays the **WhatsApp** number (a
  landline can't take WhatsApp). Most leads arrive by phone/WhatsApp, not the form.
- Google Business Profile: **5.0 from ~59 reviews**, **#1 in the local map pack**
  for "boiler service burgess hill".
- Rakin (the user) builds and runs the site; Jamie is the client.

---

## 2. Stack & hard technical gotchas

**Next.js 16.2.6 (App Router) · React 19.2.4 · TypeScript · Tailwind CSS v4**
Deployed on **Vercel** (project `jdh-gas`, org `rakinm-projects`).
Repo: `github.com/rakinmiah/JDHGas.git`, branch `main`. Push to `main` = deploy.

⚠️ **`AGENTS.md` rule: this is NOT the Next.js you know.** Read the relevant guide
in `node_modules/next/dist/docs/` before writing code. APIs differ from training data.

Gotchas learned the hard way:
- **Tailwind v4 uses the `translate` CSS property**, not `transform`, for translate
  utilities. `getComputedStyle(el).transform` reads `"none"` — assert on position /
  `getBoundingClientRect()` instead.
- **v4 important modifier is a trailing `z-0!`**, not v3's `!z-0`.
- **`next/link` mishandles same-page hash scrolling.** `Button` renders in-page `#`
  links as a native `<a>` on purpose — don't "fix" it back to `<Link>`.
- **`scroll-behavior: smooth` is deliberately NOT set** in `globals.css`. It silently
  cancelled the long jump to the footer quote form (lazy images + reveal animations
  shift layout mid-scroll). `scroll-padding-top: 7rem` clears the sticky header.
- Never run `npm run build` while a dev server is running.
- The preview tool's screenshots are flaky on below-fold content (framer-motion
  `Reveal` renders blank). Verify via DOM/SSR fetch, not screenshots.

**Commands:** `npm run dev` · `npm run build` · `npx tsc --noEmit` (typecheck).

---

## 3. Where things live

| Path | What |
|---|---|
| `src/lib/local-pages.ts` | **The town pages' single source of truth.** `LOCAL_TOWNS` (live) + `WAVE_2_TOWNS` (held back). Intro, service angles, FAQs, photo, blurb, reviews per town. |
| `src/lib/services-content.ts` | Service page content (servicing, CP12, repairs, installation, hobs). |
| `src/lib/site.ts` | `SITE` constants (phone, email, Gas Safe no., URL) + fallback `REVIEWS`. |
| `src/lib/google-reviews.ts` | Live Google rating/count/reviews via Places API. Falls back to `SITE` values with **no API key locally** — expect initials-only avatars in local preview. |
| `src/app/[localPage]/page.tsx` | The town page template (all 13 towns). |
| `src/app/areas/page.tsx` | Areas hub (map, postcode checker, town cards). |
| `src/components/home/CoverageMap.tsx` | Map pins — **keep in sync with `LOCAL_TOWNS`**. |
| `src/components/sections/PostcodeChecker.tsx` | Postcode → town matching; `LIKELY_PREFIXES` for covered-but-no-page areas. |
| `scripts/growth-report.mjs` | Weekly GSC + GA4 report (see §6). |
| `design-system/PATTERNS.md` | **Read before building any section.** P1–P9 patterns. |
| `seo/location-pages-strategy.md` | Why town pages are built the way they are. |
| `seo/review-locations.md` | Which review belongs to which town, and how we know. |

---

## 4. Design system (essentials)

Full detail in `design-system/`. The load-bearing bits:

- **P2 background rhythm** — sections alternate `bg-surface` ↔ `bg-sunken`;
  **never two `bg-ink` adjacent**; ≤1 mid-page ink + a closing ink bookend.
  Check this whenever you add/remove a section.
- **P3 two-column** — `md:grid-cols-[44fr_56fr]` (fr, not %).
- **P5 `PageHero`** — shared hero (town pages + services). Carries breadcrumbs,
  `GasSafeBadge`, `HeroSocialProof`, CTAs.
- **P8 media+aside** — map cards need `isolation:isolate z-0`.
- `.section` = padding-block 3rem/5rem/6rem · `.container-page` = 1200 max.
- Every page ends with the ink **`ContactSection`** (the `#enquiry` quote form).

**Copy voice:** plain, first-person, like Jamie talking. **No em dashes** (we swept
them out — use commas/colons/full stops). No AI-cliché lexicon. See `design-system/VOICE.md`.

---

## 5. Non-negotiable content rules

These are commitments to the client, not preferences:

1. **Never fabricate reviews, testimonials, jobs, or photo provenance.** Review text
   is transcribed **word-for-word**. A review is only attached to a town when Jamie
   has confirmed it (his GBP owner-reply sign-off names the town — that's the source).
2. **Never claim a photo was taken in a town.** `photoAlt` describes *Jamie*
   ("engineer covering Hove, servicing a boiler") — never "photographed in Hove".
3. **No "24/7" or guaranteed-emergency claims.** Opening hours (set by Jamie,
   1 Dec 2026): Mon–Fri 8am–6pm, Sat 8am–2pm, no Sundays (Google/Bing to match). "Monday to Saturday" is fine;
   "24/7" or guaranteed response times are not. This was explicitly corrected once already.
4. **No street address published** — locality level only (he's home-based; the GBP
   address should stay hidden).
5. **Don't imitate the official Gas Safe Register logo.** `GasSafeBadge` is a tasteful
   stand-in; swap for the real mark only when Jamie supplies the official pack.
6. **Never paste secrets/API keys into chat.** Rakin adds them in Vercel.
7. **Commit only when asked; never push without explicit instruction.**

---

## 6. Data access & automation (the useful part)

**Search Console + GA4 are queryable directly** — no browser needed.

- **Auth:** gcloud **Application Default Credentials** on Rakin's Mac, using *his own*
  OAuth client (the GCP org policy blocks service-account keys, and Google blocks
  gcloud's built-in client for these scopes).
  - Client file: `~/.secrets/jdh-oauth-client.json` (GCP project `JDH-Analytics`, number `154905144160`)
  - Account: `rakin.rifat.miah@gmail.com` (owner of the GSC property)
  - gcloud lives at `/opt/homebrew/share/google-cloud-sdk/bin`
  - Re-auth if expired:
    ```
    gcloud auth application-default login \
      --client-id-file="$HOME/.secrets/jdh-oauth-client.json" \
      --scopes=https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/analytics.readonly,https://www.googleapis.com/auth/webmasters.readonly
    ```
- **GA4 property:** `543081820` · **GSC property:** `sc-domain:jdhgas.co.uk`
- **Weekly report:** `node scripts/growth-report.mjs` — prints GSC clicks/impressions/
  queries/pages + GA4 sessions and lead events week-over-week, **and saves a dated
  copy** to `~/Desktop/JDH Gas Reports/Growth Report <date>.md`.
- **Scheduled tasks** (on Rakin's machine):
  - `jdh-weekly-growth-report` — Mondays ~9am; runs the script, appends an
    interpretation to the saved file, reports in chat.
  - `jdh-pack-recheck` — one-off, re-checks map-pack positions after the GBP
    category additions.
- **Microsoft Clarity** (heatmaps/session replay) — project `xhnxfnbcyi`, **gated on
  cookie consent** (never loads before Accept; that's deliberate and legally required).
  Its export API is too limited to be useful — read Clarity in the browser.

**GA4 lead events:** `phone_click`, `whatsapp_click`, `enquiry_submit` (+ `postcode_check`
as an intent signal, deliberately *not* a key event). `phone_click` = a tap on the call
button, **not a completed call** — it's a floor, and GBP map-pack calls are invisible to us.

---

## 7. Environment variables

`.env.example` lists them. Set in **Vercel** (production):

| Var | Purpose |
|---|---|
| `GOOGLE_PLACES_API_KEY` | Live Google reviews/rating. **Not set locally** — local falls back to `SITE` values. |
| `GOOGLE_PLACE_ID` | The GBP place. |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Enquiry form email delivery. |
| `NEXT_PUBLIC_GA_ID` | GA4 (public by design; defaults in code). |
| `NEXT_PUBLIC_CLARITY_ID` | Clarity (public by design; defaults in code). |
| `GOOGLE_SITE_VERIFICATION` | Optional GSC meta tag. |
| `NEXT_PUBLIC_CARTO_BASEMAPS_KEY` | Coverage-map tiles (CARTO Voyager). Free key, business use free to 1M tiles/month. Without it the maps fall back to OpenStreetMap tiles. Public by design; restrict to jdhgas.co.uk in CARTO's dashboard. Redeploy after setting. |

---

## 8. SEO position (as of mid-July 2026)

- Canonical host is **`https://www.jdhgas.co.uk`** (non-www 308s to www). All
  canonicals/sitemap/robots/schema use www — this was a real bug we fixed; don't regress it.
- **Live & indexed:** homepage, 5 service pages, 7 town pages (Haywards Heath,
  Hassocks, Hove, Portslade, Hurstpierpoint, Lewes, Henfield), `/areas`, plus
  about/reviews/contact/legal. ~21 URLs.
- **Performance:** clicks +157% and impressions +47% across the launch fortnight.
  Page-1 positions for "boiler breakdown/repairs/fitting/installations burgess hill"
  (pos 3–5). **"boiler service burgess hill" sits ~pos 16–21** — the big target; it's
  gated by domain authority (competitors have decade-old sites), not by on-page work.
- **The map pack (#1) is Jamie's reviews, not the website.** The website's job is
  everywhere the pack can't reach (other towns) + conversion. Don't over-claim SEO
  credit for the pack.
- **Review snippets:** Google **won't** show star ratings on our own organic results
  (self-serving review policy for LocalBusiness). Don't chase it with Service/Product
  review schema — that triggered a Search Console warning once and we removed it.
  `AggregateRating` lives only on the `HVACBusiness` entity in `SiteJsonLd`.
- **Growth levers that actually matter:** more Google reviews (ask customers to
  **mention their town** — it feeds both the pack and town pages) and citation
  repointing (Checkatrade/Yell/MyBuilder → jdhgas.co.uk).

---

## 9. CURRENT STATE — Wave 2 shipped 17 July 2026

**Live:** the 6 Wave 2 town pages (**Horsham, Cuckfield, Ditchling, Lindfield,
Wivelsfield, Keymer** — 13 towns total), each with a unique hero photo, blurb,
intro, service angles, FAQs. Town-verified reviews added (Hassocks ← Ann Karlsson;
Horsham ← Gary Woolnough + Diana Dodds + Suriani Hulbert; Hurstpierpoint ← Leon
Ellerton). Map pins + postcode prefixes updated (RH17 → Cuckfield; RH13 → "likely").

- **Lancing is still deliberately held** in `WAVE_2_TOWNS` — 15+ miles out, no
  demand signal. Don't launch it without a real job/review.
- Indexing (checked via URL Inspection API, 17 July): 5 of 6 new pages indexed
  same day; `/ditchling` crawled, pending. **Weeks-old gaps found on www:**
  `/services` + `/services/gas-safety-certificate` unknown to Google,
  `boiler-heating-installation` + `gas-appliances` discovered-never-crawled —
  Rakin is requesting indexing manually. GSC's registered sitemap is the old
  non-www path; the www one should be submitted in the UI (API scope is read-only).
- **Mobile reveal bug fixed post-launch:** `Reveal` used `viewport.amount: 0.15`;
  the 14-card areas grid (~5400px tall on mobile) could never satisfy it, so the
  cards never appeared. Fraction thresholds on tall elements are the trap — keep
  the height-independent `amount: "some"` + negative margin.
- The embedded preview browser **never fires IntersectionObserver callbacks** —
  that's why below-fold Reveal content looks blank there (§2). Verify scroll
  behaviour in headless Chromium (playwright-core + cached binary), not the pane.

---

## 10. Open threads

0. **BookLion widget showed "Online booking is not available yet" (checked 2 Dec 2026).** Jamie says he still
   uses BookLion, so the site keeps it (`BOOKING_LIVE = true` in `src/lib/booking.ts`). Check the BookLion
   settings if the message persists. Arrival is a four-hour slot chosen at booking (Jamie, 2 Dec 2026);
   the servicing page and `/book` both say so. The site shows no service price by choice.
   **Servicing options (14 Dec 2026, replaces the 2 Dec model):** two choices, in-depth (£109, 1 to 1.5 hours, full
   safety checks) and full strip-down (£139, 1.5 to 2.5 hours, "goes the extra mile"). The first visit is NOT always
   a strip-down. The site leads with "from £109" and shows £139 on the strip-down card and FAQ. Parts are quoted
   separately and are not mentioned beyond "we give you a quote first". The old
   `/services/boiler-strip-down-service` 308-redirects to `/services/boiler-servicing`
   (`next.config.ts`). The old page had 0 Search Console impressions in 16 months.

0b. **IndexNow (Dec 2026).** Key file `public/f67ba55857a62386d9664fa33aa2f6a8.txt` (public by design) and
   `.github/workflows/indexnow.yml`, which submits changed sitemap URLs to api.indexnow.org after each successful
   Vercel Production deployment (or by hand: Actions → IndexNow → Run workflow; tick "all pages" to send everything). Bing Webmaster Tools then shows
   submissions under IndexNow. Don't rotate the key without updating both files.
   **Page dates (Dec 2026):** the sitemap's `<lastmod>` comes from `src/lib/page-dates.json`, not the build
   time. **After editing page content, run `npm run page-dates` and commit the JSON.** Each page's date moves
   only when its own content changes (its entry in services-content/local-pages/help-content, or a fixed
   page's own files; see `scripts/page-dates.mjs`). IndexNow then submits only pages dated on or after its
   last successful run, so a deploy with no content change submits nothing. `npm run build` warns if the
   JSON is out of step; `--seed` rebuilds every date from git history (needs a full clone).
   **Image alts (Dec 2026):** logos and reviewer photos now carry alt text for Bing's "alt missing" notice; all
   sit in aria-hidden wrappers or labelled controls. The homepage van photo keeps `alt=""` on purpose (Jamie).

1. **Chris Jarvest review (Lindfield)** — Jamie's reply confirms Lindfield, but the
   review *text* hasn't been captured yet. Lindfield is the one new town with no
   review. Needs the full text from the GBP reviews screen (never invent it).
2. **Google Business Profile checklist** — sent to Jamie, partially done:
   - ✅ Categories added (Central Heating Service, Gas installation service, Gasfitter;
     primary stays **Gas engineer**)
   - ⬜ **Hide the home address** (247 Chanctonbury Rd is public + Street View of the
     house — privacy + he's a service-area business; hiding it does NOT hurt ranking)
   - ⬜ Fuller description, Services section, service areas, Instagram link
   - ⬜ GA4 property currency is USD → should be GBP
3. **GA4 key events** — confirm `phone_click` / `whatsapp_click` / `enquiry_submit`
   are starred as key events; set event data retention to **14 months** (default 2).
4. **Wave 3 (later):** dedicated service×town pages **only where data proves demand**
   (CP12 + servicing for the towns that earn impressions). Not a blanket 5×13 matrix —
   that's the doorway-page pattern we've deliberately avoided.
5. **Photo library:** ~10 unused job photos in `Imagery/`. No page currently lacks a
   hero, so they're stock. A "Recent work" gallery is the obvious use if wanted.
6. **Online booking (live 19 Nov 2026).** `/book` embeds Jamie's QuoteLion/BookLion
   widget (`src/lib/booking.ts`, `components/booking/BookingWidget.tsx`), a reimplementation
   of QuoteLion's official inline embed (`iframe[data-booklion-inline]` + their
   `quotelion.co.uk/widget/booklion.js`: same v1 protocol, canonical origin
   `https://quotelion.co.uk`). Their floating "Book now" button snippet was deliberately not
   used (fixed bottom-right at max z-index over the mobile Call/WhatsApp bar, forced styling,
   shows on every page). Only the annual boiler service is bookable there. **Still for Jamie
   to change in QuoteLion:** the business name "Jamie Hannah" → "JDH Gas Services"; the
   "Fixed Price, paid when you book" label (the widget's own copy says payment comes later
   by ServiceM8 invoice); and the flow shows prices (service configured at £139 with a £99
   deposit; radiator add-on +£60), which the site itself no longer does.
   The widget never reports a completed booking, so GA4 sees `booking_start`/`booking_step`
   only; real bookings are in QuoteLion/ServiceM8.
7. **Coverage map tiles (broken 18 Nov 2026, fixed 19 Nov).** CARTO now requires a free API
   key; without one every tile is an "API KEY REQUIRED" watermark (HTTP 200, so nothing errors).
   `CoverageMap` uses CARTO only when `NEXT_PUBLIC_CARTO_BASEMAPS_KEY` is set and otherwise
   falls back to OpenStreetMap's own tiles (fine for light use, softer on retina). Rakin
   requests the key at carto.com/basemaps/apikey, restricts it to jdhgas.co.uk, adds it in
   Vercel and redeploys. Check: a live tile over 2049 bytes means the key works (the
   watermark is exactly 2049).
8. **New main number 01444 670 101 (site switched 20 Nov 2026).** `SITE.phoneDisplay/phoneHref`
   is the landline; `SITE.mobileDisplay/mobileHref` is the backup; `whatsappHref` stays on
   the mobile. **Still to do off-site:** Jamie sets 01444 670 101 as the **primary phone on
   the Google Business Profile** (mobile as an additional phone), then the citations
   (Checkatrade/Yell/MyBuilder etc.) to match, so the NAP agrees everywhere. `phone_click`
   already carries `phone_number`, so the landline/mobile split is measurable once that
   parameter is registered as a GA4 custom dimension. The van livery still shows the mobile,
   which is fine: it's still a working line.

---

## 11. How Rakin likes to work

- **Verify, don't assume.** Check the live site / real data before claiming something
  works. He values being told "this is too early to tell" over invented trends.
- **Be honest and objective**, including when the answer is "don't build that."
  (Example: an Ansty page was rejected because the "search volume" was a bot —
  99.6% desktop, 0 clicks from 478 impressions at pos 1.5.)
- **He decides when to ship.** Stage and verify; wait for the word.
- Small numbers are noisy — say so rather than over-reading a quiet week.
