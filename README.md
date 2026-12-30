# GLARA

**Live: https://glara.shop**

Floating bathroom vanity systems — a full storefront built from the Figma source of truth.
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Prisma + PostgreSQL.

Bilingual (English / Arabic) with full RTL, a customisation lab, cart and checkout,
customer accounts, and an admin back office.

---

## Getting started

```bash
npm install
npm run db:push
npm run db:seed
npm run dev
```

The app runs at http://localhost:3000 and opens in Arabic; the header toggle switches
to English for as long as the visitor stays on `/en`.

### Seeded accounts

This repository is public, so it ships no working password. The seed reads the
admin credentials from the environment:

```
SEED_ADMIN_EMAIL="you@example.com"     # creates the admin when there is none
SEED_ADMIN_PASSWORD="…"                # optional
```

Without `SEED_ADMIN_PASSWORD` the seed mints a random one and prints it once —
copy it from the seed output.

### Environment

`.env` holds four values:

```
DATABASE_URL="postgresql://…"  # pooled connection — what the app uses
DIRECT_URL="postgresql://…"    # direct connection — migrations only
AUTH_SECRET="…"                # sign the session JWT — change before deploying
NEXT_PUBLIC_SITE_URL="…"       # canonical URLs, sitemap, Open Graph
```

Serverless functions open a connection per invocation, so `DATABASE_URL` points
at a connection pooler. Prisma Migrate needs a real session and uses `DIRECT_URL`.

---

## Deployment

Vercel, from `main` on GitHub — every push builds and, if green, goes live.
The build runs `prisma migrate deploy` before `next build`, so the schema and
the code ship together.

The database is Neon Postgres, provisioned through the Vercel Marketplace, which
injects `DATABASE_URL` and `DATABASE_URL_UNPOOLED` into the project. `DIRECT_URL`
is set by hand from the unpooled value.

**Regions.** Neon sits in `us-east-1`, so `vercel.json` pins the functions to
`iad1` beside it. A page render makes several queries; paying an Atlantic
crossing on each one costs far more than the single trip from the reader to the
edge, and static assets come off the CDN POP nearest them either way. If the
database ever moves to Europe, move the function region with it.

**Cold starts.** Neon scales its compute to zero when idle. `src/lib/prisma.ts`
appends `connect_timeout` to the connection string so the first request after a
quiet spell waits for the wake-up instead of failing.

---

## Scripts

| Script             | What it does                                        |
| ------------------ | --------------------------------------------------- |
| `npm run dev`      | Development server                                  |
| `npm run build`    | `prisma generate` then a production build           |
| `npm start`        | Serve the production build                          |
| `npm run typecheck`| `tsc --noEmit`                                      |
| `npm run db:push`  | Push the schema to the database                     |
| `npm run db:seed`  | Sync the catalogue (never deletes; see below)       |
| `npm run db:studio`| Prisma Studio                                       |

---

## Routes

Every page lives under `/[locale]`, where locale is `en` or `ar`.

| Route                      | What it is                                                  |
| -------------------------- | ----------------------------------------------------------- |
| `/`                        | Home — hero, four finishes, made to measure, how to measure |
| `/units`                   | The four finishes                                          |
| `/units/[slug]`            | Product detail — gallery, finish, ask on WhatsApp           |
| `/customize`               | Made to measure: finish, size, basin, sent on WhatsApp      |
| `/cart`                    | Cart with quantity control and order summary                |
| `/checkout`                | Contact, delivery, payment; places the order                |
| `/orders/[number]`         | Order confirmation                                          |
| `/account`                 | Orders, saved units, saved configurations                   |
| `/account/login`, `/register` | Session auth                                             |
| `/support/[topic]`         | Installation, warranty, care, FAQs                          |
| `/guides`, `/guides/[slug]` | Buying guides, in `src/content/guides.ts`                 |
| `/contact`                 | WhatsApp and phone                                          |
| `/admin`                   | Dashboard, orders, products, enquiries, subscribers         |

`/sitemap.xml` and `/robots.txt` are generated from the catalogue. `/llms.txt` is the
same content in plain text for AI assistants.

## API

| Endpoint                     | Methods                | Notes                                    |
| ---------------------------- | ---------------------- | ---------------------------------------- |
| `/api/cart`                  | GET POST PATCH DELETE  | Cookie-scoped cart; prices come from the server |
| `/api/orders`                | POST                   | Creates the order and empties the cart   |
| `/api/auth/{login,register,logout}` | POST            | JWT session cookie, bcrypt hashes        |
| `/api/admin/orders/[id]`     | PATCH                  | Order status; admin only                 |
| `/api/admin/products/[id]`   | PATCH                  | Active / featured flags; admin only      |

---

## How it fits together

**Locale.** Arabic is the default: `src/middleware.ts` permanently redirects any bare
path to `/ar`, whatever the browser language.
`src/i18n/dictionaries/{en,ar}.ts` hold every string; the English file is the
source of the `Dictionary` type, so a missing Arabic key is a build error.
Direction, fonts and metadata all follow from the route param.

**Money.** Prices are whole units in the store currency. Anything the customer
can influence — finish, size — is priced on the server
(`/api/cart`), never from the client payload. Cart lines
snapshot the name and image so a catalogue edit cannot rewrite history.

**Cart.** A `glara_cart` cookie points at a `Cart` row. Signing in claims the
anonymous cart rather than discarding it.

**Auth.** `jose`-signed JWT in an httpOnly cookie, bcrypt password hashes,
`requireUser` / `requireAdmin` guards on the server, and the admin layout
redirects before rendering.

**Design tokens.** `src/app/globals.css` carries the palette, type scale and
easing lifted from Figma; components use those tokens rather than raw hex.

---

## The catalogue and prices

`prisma/catalogue.ts` is the range: one wall-hung design in four finishes, made to
measure. `npm run db:seed` brings the database in line with it. It upserts these
products and switches off any other; it never deletes a product, order or account.

A product with `basePrice: 0` shows "priced by size", and the order goes through
WhatsApp with the finish and size already written. Give it a price in EGP and at
least one size, seed again, and the cart and checkout open for it. The phone number
and every WhatsApp link come from `src/lib/contact.ts`.

## The 3D viewer

`src/components/lab/VanityScene.tsx` builds the unit from primitives rather than
loading a model: two handleless drawers, the finger gaps, the basin slab and the tap
are generated from the size and finish, so typing a width changes the unit live. The
wood is cropped from the product photos and repeats at a fixed world scale.

---

## Design source

Figma file `4zvBROXpeCwwRjnTUMGNg3` — home `15:2014`, catalogue `22:3484`,
product `29:4487`. Product renders were exported from that file into
`public/products/`. The four current finishes (`glara-*.webp`) replaced them.
