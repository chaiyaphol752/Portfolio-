# Chaiyaphol — Freelance web developer

A freelance landing site in English, German and Thai for large projects: factory systems, university websites, platforms and company sites. It opens on a 3D building site that flies from one kind of project to the next, shows real work and a sample of the written scope a client gets before work starts, and backs each claim with a link the visitor can check. Clients can hire directly or through Upwork and Fastwork. Projects are labelled **Live**, **Prototype** or **Experiment**, AI use is stated openly, and every enquiry runs through a real contact pipeline that delivers by email.

Live: https://chap-dev-profi.vercel.app

| Page | Route | What it shows |
|------|-------|---------------|
| Home | `/` | 3D stage with the four kinds of project, selected work, process with sample scope sheet, checkable proof, ways to hire, FAQ |
| Work | `/projects` | Live projects, prototypes and experiments (clearly labelled) |
| About | `/about` | Background, education, languages and how work gets done |
| Contact | `/contact` | Project enquiry form, email and phone |
| Privacy | `/privacy` | What the site does with data; names the delivery channels actually configured |
| Marketplace editions | `/via/upwork`, `/via/fastwork` | The home page without any contact details (see below) |
| Skills | `/capabilities` | Practical skills and explorations as one connected network |
| AI systems | `/ai-native` | Python-generated circuit, cloud/local routing, bounded autonomy, multi-agent development |
| Case studies | `/case-studies` | Problem → constraints → decisions → architecture → testing → deployment |
| Lab | `/lab` | Four working tools: API request inspector, JSON inspector, responsive preview, colour tokens |
| Systems | `/systems` | The real architecture of this site, live `/api/health`, public GitHub data |
| Console | `/command-center` | Live status, stack, routes, safe terminal and Cmd/Ctrl+K palette |

Every page exists under `/en`, `/de` and `/th`. Copy is stored locally; nothing is translated at runtime.

## Marketplace editions

Upwork does not allow sharing contact details before a contract starts (in a profile, proposal or interview), and a link to a page that shows them counts too. So this site has a second edition of the home page for use on marketplace profiles and in proposals:

- `/en/via/upwork`, `/de/via/upwork`, `/th/via/upwork`
- `/en/via/fastwork`, `/de/via/fastwork`, `/th/via/fastwork`

These pages show the offer, proof, services, work and process, but no email address, no phone number, no contact form and no links into pages that carry them. They are `noindex`. `scripts/e2e.mjs` checks the HTML for leaked contact details.

To show "Continue on Upwork / Fastwork" buttons, set the profile URLs in `src/config/profile.ts` (`platforms.upwork`, `platforms.fastwork`). Left `undefined`, the pages explain how platform contracts work but show no button.

## Design

"Building site": big websites are built like big buildings. Two colours carry everything, marigold `#ffb71b` for the ground and workwear blue `#12224f` for the text and the night; reading sections are cool white. Semantic tokens live in `src/app/globals.css`; `.stage` and `.night` are scopes that remap them. Headings use Mitr, everything else Anuphan (both cover Latin and Thai). The font files are in `src/fonts`, with their licences, so a build needs no font server.

### The 3D stage

`src/components/stage` draws the model behind the opening of the home page with [three.js](https://threejs.org). There are no model files: every building is put together from boxes and cylinders in code.

| File | What it does |
|------|--------------|
| `kit.ts` | Paint colours, and a builder that merges primitives into one mesh per material |
| `buildings.ts` | The factory, the university, the platform, the office tower with its crane, and the trucks |
| `scene.ts` | Camera views, assembly, day and night, name tags. `views` holds one camera position per stop |
| `StageCanvas.tsx` | Loads the scene when the browser is idle, links it to scrolling and dragging, day/night switch |

- All text is ordinary HTML and readable before, without and behind the model.
- `three` is fetched only where a graphics chip exists. Everyone else gets prepared pictures of the same views from `public/stage`.
- `prefers-reduced-motion` turns it into a still model that changes view without travelling.
- It stops drawing off screen, runs at half rate on idle phones, and lowers its resolution when frames take too long.

If you change a building, renew the pictures in `public/stage` and the social image `public/og.png`, which show the same model.

## Before relying on the claims

The home page and FAQ make commitments on your behalf: a written scope and quote before work starts, a preview link at every milestone, the code handed over in the client's own account, and fixes for anything that does not work as the scope describes. Read `src/content/home.ts` and change anything you do not want to promise. No prices, durations, client counts or reviews are stated anywhere; a test (`src/components/pages/home/content.test.ts`) fails if one is added by accident.

The privacy notice (`src/content/privacy.ts`) describes what the code does. It is not legal advice, and it is not an Impressum: a site offering services from Germany normally needs one with a postal address. Add it before promoting the site.

## Edit your information

Personal and contact details live only in **`src/config/profile.ts`**: name, headline, availability, location, email, phone, GitHub / LinkedIn links, marketplace profile URLs and the source repository. Setting `availability` to `"limited"` or `"closed"` updates the availability indicator everywhere. Optional links left `undefined` are hidden.

Page copy is in `src/content/*.ts`, one typed module per page with `en`, `de` and `th`. The type comes from the English copy, so a missing translation fails the type check. Project data (status, categories, stack, links) lives in `src/components/pages/projects/data.ts`.

## Stack

Next.js (App Router) · React · TypeScript (strict) · Tailwind CSS v4 · Zod · Resend · three.js · Neon serverless Postgres (optional) · Python 3 (build-time generator) · Vitest · Playwright · Vercel.

No UI kit, no animation library. Diagrams are SVG and CSS; the home page model uses three.js.

## Contact pipeline

```
Browser form (client-side Zod check)
  → Server Action            src/app/actions/contact.ts
  → Zod validation           src/lib/contact/schema.ts   (stable error codes, localized in the UI)
  → honeypot + rate limit    src/lib/contact/rate-limit.ts
  → delivery service         src/lib/contact/deliver.ts
       ├─ Resend email        src/lib/contact/email.ts    → CONTACT_TO_EMAIL, Reply-To = visitor
       ├─ PostgreSQL          src/lib/contact/store.ts    (optional, table contact_submissions)
       └─ webhook             (optional, Slack/Discord-compatible JSON)
  → typed result             success · invalid · rate-limited · unavailable · error
```

- A submission succeeds when at least one channel accepts it. If none does, the same message can be sent again: a failed attempt is not remembered as a duplicate.
- Without JavaScript the form cannot submit; email and phone stay visible next to it.
- If nothing is configured, the form says so and shows email and phone instead of pretending.
- Email HTML escapes all user input; the subject line is stripped of line breaks.
- With a sender on a verified domain (`CONTACT_FROM_EMAIL`), visitors also get a localized acknowledgement. It never affects whether the owner notification counts as delivered, and it is skipped if it would mail the owner's own inbox.
- `RESEND_API_KEY` is read only on the server (`server-only` module).

## Python-generated AI circuit

`scripts/generate_ai_circuit.py` (standard library only) defines the topology of the AI-assisted engineering system, lays it out on a grid, routes traces orthogonally with 45° chamfers and writes:

- `src/generated/ai-circuit.json` — nodes, traces, focus sets and metadata, rendered interactively by `src/components/circuit`
- `public/generated/ai-circuit.svg` — a standalone static rendering

```bash
npm run generate:circuit
```

Both outputs are committed, so production never needs Python. `src/generated/circuit.test.ts` checks that the JSON and SVG match and that every trace connects real nodes.

## Environment variables

Copy `.env.example` to `.env.local`. Never commit real values.

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap and Open Graph |
| `RESEND_API_KEY` | Enables the email channel |
| `CONTACT_TO_EMAIL` | Recipient of message notifications (defaults to the profile email) |
| `CONTACT_FROM_EMAIL` | Sender on a Resend-verified domain; empty uses Resend's test sender, which can only deliver to the Resend account owner |
| `CONTACT_SEND_CONFIRMATION` | `false` disables the visitor acknowledgement |
| `DATABASE_URL` | Optional Postgres connection string |
| `CONTACT_WEBHOOK_URL` | Optional webhook for submissions |
| `GITHUB_TOKEN` | Optional, raises the GitHub API rate limit |

`/api/health` reports which channels are configured, without revealing values.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
```

Keep `node_modules` off exFAT/FAT drives; they do not support the symlinks npm needs.

## Quality checks

```bash
npm run generate:circuit
npm run lint
npm run typecheck
npm test             # Vitest: content rules, i18n, routing, validation, contact action, email, delivery, circuit, lab tools, terminal
npm run build

# Against a running production server (npm run build && npm start -- -p 3100):
BASE_URL=http://localhost:3100 node scripts/qa.mjs     # screenshots, console errors, horizontal overflow
BASE_URL=http://localhost:3100 node scripts/e2e.mjs    # functional checks, incl. no contact details on /via/* pages
```

## Deployment

The GitHub repository is connected to the Vercel project, so every push to `main` deploys to production. Configure environment variables in Vercel (Settings → Environment Variables) or with `vercel env add`. The Resend Marketplace integration (`vercel integration add resend`) provisions `RESEND_API_KEY`.

## Content honesty

Projects are labelled **Live Project**, **Prototype**, **Experimental Project**, **Learning Project**, **Concept Project** or **Concept / Experimental Architecture**. Only links that really exist are shown; no metrics, clients or testimonials are invented. Add real work in `src/components/pages/projects/data.ts` and `src/content/projects.ts`.

## Folder structure

```
src/
  app/
    [locale]/
      layout.tsx         document shell (fonts, metadata)
      (site)/            pages with full navigation, footer and contact details
      (platform)/via/    marketplace editions without contact details
    actions/contact.ts   contact Server Action
    api/health/          health Route Handler
    sitemap.ts robots.ts manifest.ts
  components/
    shell/               header, menu, language switcher, command palette, footer
    ui/                  buttons, availability, contact actions, CTA band, stamp
    circuit/             interactive renderer for the generated circuit
    stage/               3D building site on the home page
    pages/<page>/        components owned by each page
  config/                profile.ts (personal info), pages.ts (routes), evidence.ts (proof links)
  content/               typed EN/DE/TH copy
  fonts/                 Mitr, Anuphan, Geist Mono (OFL)
  generated/             Python-generated circuit JSON (+ test)
  i18n/                  locales, routing helpers
  lib/                   contact pipeline, GitHub, lab tools, terminal engine, SEO
  proxy.ts               locale redirect
scripts/                 generate_ai_circuit.py, qa.mjs, e2e.mjs
```
