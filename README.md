# Vientos & La Yareta

Frontend for the Vientos & La Yareta hotel website (San Pedro de Atacama). React + Vite + TypeScript, with a small
Azure Functions API for the booking form. Room and area photos are read live from two public Supabase Storage
buckets — nothing is hardcoded or duplicated locally.

## Architecture

The code favors small, single-purpose pieces wired together through interfaces (SOLID), so no component talks to
Supabase or `fetch` directly:

```
src/
  config/env.ts              Typed, validated access to VITE_* env vars
  types/domain.ts            Domain types (Room, Lodge, BookingFormValues, ...)
  content/                   Static editorial copy (room descriptions, prices, FAQs)
  services/
    http/                    HttpClient interface + fetch-based implementation
                              (timeouts, aborts, normalized errors — the one place
                              that talks to our own /api handlers)
    storage/                 StorageRepository interface + Supabase implementation
                              (lists bucket folders/images, builds public URLs)
    booking/                 BookingRepository interface + implementation that
                              posts to the protected /api/booking handler
    index.ts                 Composition root: wires concrete classes to interfaces
  hooks/                     useRooms, useRoomDetail, useLodgeMedia, useBookingForm...
                              — components depend on these, never on services directly
  components/, pages/        UI, grouped by feature (home, rooms, booking, gallery, layout)

api/                         Azure Functions (Node/TS) — the protected HTTP handler
  src/functions/booking.ts   Validates input server-side, rate-limits, notifies
  src/validation/booking.ts  Server-side validation (never trusts the client)
  src/security/rateLimiter.ts  Best-effort in-memory rate limiting
```

**Why a backend handler at all, if the buckets are public?** Listing/reading the public image buckets is safe to do
straight from the browser with the Supabase anon key — that's what the anon key is for. Writes (booking submissions)
are different: they go through `api/booking`, the one place that validates input server-side, rate-limits, and would
hold any future secret (an email/CRM API key) that must never ship to the browser.

## One site per lodge, one or two domains

The home page (`/`) is a selector with one arched window per lodge, like trupam's school/kindergarten picker. Each
lodge then has its own site: `/vientos/...` and `/yareta/...` (home, `cuartos/:id`, `galeria`, `reservar`, and
`cafeteria` for La Yareta only). Lodge-specific copy lives in `src/content/lodges.ts`, `lodgeCopy.ts` and `faq.ts`.

**Two domains, one app.** Azure Static Web Apps lets one app answer on several custom domains (Free plan: 2, Standard:
5), so both domains can point at this same deployment:

1. Azure Portal → the Static Web App → **Custom domains** → **Add** each domain (`www` subdomains with a CNAME;
   apex domains need a TXT validation plus an ALIAS/ANAME record, or Azure DNS).
2. Add the GitHub secrets `VITE_DOMAIN_VIENTOS` and `VITE_DOMAIN_YARETA` (the host exactly as added in Azure, e.g. `www.layareta.cl`) and redeploy.

On a lodge's own domain the site opens straight on that lodge, without the `/yareta` prefix, and links to the other
lodge go to the other domain. With both variables empty everything works on a single domain with the selector, like
trupam.

**Cafeteria menu.** Set `VITE_CAFETERIA_MENU_URL` to a public link to the menu (e.g. a PDF uploaded to Supabase
Storage); the cafeteria page shows it as a QR code and a "Ver la carta" button. Empty shows "pronto".

## Rooms, rates and photos

`src/content/rooms.ts` holds the 2026 rate sheet: every room, its beds/bath/capacity and price tiers. Each room names
the Storage folder its photos live in (`folder`); rooms without a folder yet (Astro Camper, Catarpe) show their
lodge's photo until one is uploaded.

Photos come from the two public Supabase buckets (`Vientos` and `Yareta`):

```
<bucket>/Areas comunes/*.jpg              → hero, selector, service cards, cafeteria, contact, gallery
<bucket>/Habitaciones/<Room folder>/*.jpg → that room's photos
```

The hero and lodge cards use known files from "Areas comunes" (`src/content/media.ts`) by public URL, so they load
with no extra setup. **Room photos and the full gallery need the buckets to be listable:** "Public" on a bucket only
allows downloading by URL, so run `supabase/storage-policy.sql` once in Supabase → SQL Editor. Without it, rooms fall
back to the lodge photo and the browser console warns about it.

## Local development

```bash
npm install
cp .env.example .env   # fill in your Supabase project URL + anon key
npm run dev
```

The booking form needs the API too. Easiest path is the [Azure Static Web Apps CLI](https://learn.microsoft.com/azure/static-web-apps/local-development),
which proxies both together on one origin (matching how it works in production):

```bash
npm install -g @azure/static-web-apps-cli
cd api && npm install && cd ..
npm run build          # or `npm run dev` in one terminal, swa in another
swa start dist --api-location api
```

Without `swa`, you can run the API standalone with the Azure Functions Core Tools (`cd api && npm start`, needs
`local.settings.json` copied from `local.settings.json.example`) — but then set `VITE_API_BASE_URL=http://localhost:7071/api`
in `.env` and add your Vite dev origin to `Host.CORS` in `api/local.settings.json`, since it's no longer same-origin.

## Deploy to Azure Static Web Apps (Free plan)

The Free plan includes exactly what this project needs: static hosting for the built frontend **and** a managed
Azure Functions API under `/api`, both from one GitHub-connected resource, no separate Function App to pay for.

### 1. Create the resource

1. Push this repo to GitHub.
2. Azure Portal → **Create a resource** → **Static Web App**.
3. Plan: **Free**. Deployment source: **GitHub**, then pick this repo/branch.
4. Build details:
   - **Build presets:** React
   - **App location:** `/`
   - **Api location:** `api`
   - **Output location:** `dist`
5. Create. Azure commits a workflow file to `.github/workflows/` for you and adds its deploy-token secret to the
   repo automatically.

   **Important:** the workflow Azure generates does not pass any `VITE_*` secret to the build. Add the `env:` block
   from `.github/workflows/azure-static-web-apps-green-cliff-045fd4510.yml` to the `Build And Deploy` step, or the
   site fails at load with "Missing required environment variable".

### 2. Set the frontend's build-time secrets (GitHub)

Vite bakes `VITE_*` variables into the JS bundle **at build time** — the GitHub Actions build step needs them as
**repository secrets** (Settings → Secrets and variables → Actions), not as Azure app settings:

| Secret name                     | Value                                  |
| -------------------------------- | --------------------------------------- |
| `VITE_SUPABASE_URL`              | Your Supabase project URL               |
| `VITE_SUPABASE_ANON_KEY`         | Your Supabase anon (public) key         |
| `VITE_SUPABASE_BUCKET_VIENTOS`   | `Vientos` (or your bucket's real name)  |
| `VITE_SUPABASE_BUCKET_YARETA`    | `Yareta` (or your bucket's real name)   |
| `VITE_CONTACT_EMAIL`             | Optional. Hidden on the site if unset   |
| `VITE_CONTACT_PHONE`             | Optional. Hidden on the site if unset   |
| `VITE_DOMAIN_VIENTOS`            | Optional. Vientos' own domain           |
| `VITE_DOMAIN_YARETA`             | Optional. La Yareta's own domain        |
| `VITE_CAFETERIA_MENU_URL`        | Optional. Link to the cafeteria menu    |

Push to the deployed branch (or re-run the workflow) after adding these — the previous build won't have them.

### 3. Set the API's runtime secrets (Azure Portal)

The Functions API reads its own environment at **runtime**, so this one *does* go in Azure, not GitHub: Portal → your
Static Web App → **Environment variables** (previously "Configuration") → add:

| Name                          | Value                                                                 |
| ------------------------------ | ---------------------------------------------------------------------- |
| `BOOKING_NOTIFY_WEBHOOK_URL`   | Optional. A webhook URL (Zapier/Make/Power Automate, or your own endpoint) that receives each booking as JSON. Leave unset to just log bookings in the Function's logs (Log stream / Application Insights). |

Every submitted booking is always validated, rate-limited and logged regardless of this setting — it only controls
whether something *outside* Azure also gets notified.

### 4. Done

Every push to the connected branch rebuilds and redeploys both the static site and the API. Pull requests get their
own temporary staging environment automatically (and it's torn down when the PR closes) — that's what the
`close_pull_request_job` in the workflow handles.

## Scripts

```bash
npm run dev       # Vite dev server
npm run build     # tsc -b && vite build
npm run preview   # preview the production build locally
npm run lint       # oxlint
```
