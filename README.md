# Kerbside

Marketing site for a mobile vehicle diagnostics business covering England and Wales.
React + Vite on the front, a single Cloudflare Worker behind it for the booking enquiry.

Brand name, phone numbers, prices and copy are placeholders. Everything a human would
want to change lives in **one file**: `src/content.ts`.

---

## Running it

```bash
npm install
npm run dev        # UI on http://localhost:5173
npm run dev:api    # Worker on http://localhost:8787 (the form posts here in dev)
```

`vite.config.ts` proxies `/api` to port 8787, so run both when you want to test the form.
The UI works without the Worker; only submitting the form needs it.

```bash
npm run build      # type check + production build into dist/
npm run preview    # build, then serve exactly what Cloudflare will serve
npm run deploy     # build + wrangler deploy
```

## Changing the content

| What | Where |
| --- | --- |
| Business name, phone, email, hours, insurance | `brand` in `src/content.ts` |
| Services, prices, durations, what each covers | `services` |
| Steps, coverage regions, pricing plans, reviews, FAQ | same file, one export each |
| Cities on the coverage map | `src/data/cities.ts` (real lat/lon, the map is a projection) |
| Page title, description, structured data for Google | `index.html` |

The map draws itself from coordinates, so adding a city is two numbers rather than a new
drawing. `major: true` labels it at rest; without it the name appears when its region is
picked, which is what keeps the Midlands cluster readable.

## Booking enquiries

`POST /api/enquiry` validates the payload and then, in order, does whatever is wired up:

1. **KV** if an `ENQUIRIES` namespace is bound (uncomment it in `wrangler.jsonc`)
   ```bash
   npx wrangler kv namespace create ENQUIRIES
   ```
2. **Webhook** if `ENQUIRY_WEBHOOK` is set: Telegram bot, Slack, Make, anything that
   accepts JSON.
   ```bash
   npx wrangler secret put ENQUIRY_WEBHOOK
   ```
3. **Logs**, always. `npx wrangler tail` shows every enquiry either way.

With nothing configured the endpoint still returns 200 and the lead lands in the logs,
so the form is never broken by a missing binding. Wire up at least the webhook before
handing the site to a real customer.

## Deploying

Two targets. `DEPLOY_TARGET=pages` is the only difference in the build: it switches the
base path from `/` to `/kerbside/`.

### GitHub Pages (current preview)

```bash
npm run deploy:pages
```

Builds, adds `.nojekyll`, and force pushes `dist/` to the `gh-pages` branch. Live at
**https://halinskiy.github.io/kerbside/**.

Pages serves static files only, so **`/api/enquiry` does not exist there**. The form
detects the failure and offers a prefilled email and the phone number instead, so the
lead still reaches someone. To make the form post properly from Pages, deploy the Worker
and point the site at it:

```bash
npx wrangler deploy                      # gives you kerbside.<subdomain>.workers.dev
npx wrangler secret put ALLOWED_ORIGIN   # https://halinskiy.github.io
echo 'VITE_ENQUIRY_ENDPOINT=https://kerbside.<subdomain>.workers.dev/api/enquiry' > .env
npm run deploy:pages
```

`ALLOWED_ORIGIN` is what switches CORS on in the Worker. Left unset the endpoint answers
same origin only, which is correct for the Cloudflare deployment below.

### Cloudflare Worker (recommended for the real site)

```bash
npx wrangler login
npm run deploy
```

One origin serves both the assets and the API, so no CORS and no split configuration.
Then point the domain at the Worker in the Cloudflare dashboard, and update `index.html`
(the canonical link, `og:url` and the JSON-LD block) to the real address.

## Structure

```
src/
  content.ts          all copy, prices, contact details
  data/cities.ts      coverage map coordinates
  styles/
    tokens.css        the design system: colour, type, space, radius, motion, layout
    base.css          reset, type primitives, the three vertical rhythms
    ui.css            buttons, cards, fields, pills, accordion
    sections.css      composition of each section, plus the morph geometry
  lib/
    motion.ts         easings, one shared rAF loop, document space tweening
    useSearchMorph.ts the hero to header search collapse
    useReveal.ts      the single entrance animation
    useProgress.ts    scroll progress for the step rail
  components/         one file per section
worker/index.ts       assets + /api/enquiry
```

`docs/DESIGN.md` explains the rules the design system holds itself to, and why the two
morphs are built the way they are.
