# Plan: move tierratrace.in from Vercel + GoDaddy DNS to Cloudflare

Status: **plan only, nothing implemented.** Written 2026-12-22. A new Claude session can read this file and execute it phase by phase, stopping at every "User" step.

Target: the existing Cloudflare account `b20d1563bed77d72891d88aba02662eb` (the same one that hosts rebellionllp.com and namolabs.in). Same pattern as the main site: a Cloudflare Worker with static assets, custom domains on the zone, DNS on Cloudflare.

## 1. Current state (verified 2026-12-21/22)

| Thing | Today |
| --- | --- |
| Code | GitHub `RebellionLLP/TierraTraceWebsite`, branch `main`. Vite 6 + React 19 + Tailwind 4 single-page app. Build: `tsc --noEmit && vite build` to `dist/`. Routing uses `#/...` URLs (for example `tierratrace.in/#/contact`), so there are no server-side route files to reproduce. |
| Server code | One function, `api/support.ts` (web-standard `POST(request)`), used by the Support and Contact/briefing forms. Sends plain-text mail through the Resend REST API. Helper: `api/_lib/validate.ts`. Reads `RESEND_API_KEY`, `SUPPORT_EMAIL_TO`, `SUPPORT_EMAIL_FROM`, optional `ALLOWED_ORIGINS` (default: `https://www.tierratrace.in`, `https://tierratrace.in`). Origin check, 20 KB body cap, honeypot + 2.5 s timing check, in-memory rate limit (5 per 10 min per IP). |
| Hosting | Vercel Hobby, project **`tierra-trace`**, team `namojnamolabs-2979s-projects`. This is a **different Vercel login** from the Chrome login Claude controls (`Namoj's projects`, `namoj-design`). Domains on it: `tierratrace.in` (308 to `www`), `www.tierratrace.in` (Production), `tierra-trace.vercel.app`. Auto-deploys from `main`. |
| Duplicate project | `tierra-trace-website` in the other team (`Namoj's projects`) also builds the same repo but has only a `vercel.app` address. Claude added three env vars to it by mistake on 2026-12-22. It serves no traffic. Delete it at the end. |
| Live env vars (on `tierra-trace`) | `RESEND_API_KEY` (Resend key `tierratrace-vercel-sending`, Sending access, domain rebellionllp.com), `SUPPORT_EMAIL_TO=info@rebellionllp.com`, `SUPPORT_EMAIL_FROM=TierraTrace <info@rebellionllp.com>`. Mail was tested end to end by the owner. |
| DNS | GoDaddy nameservers `ns37.domaincontrol.com`, `ns38.domaincontrol.com`. Apex `A 216.198.79.1`. `www` `CNAME 0bc2194e091a3e1c.vercel-dns-017.com`. TXT `google-site-verification=PDv1OjDsv-C3mrhYbagyN0bEvTwAiX-1dX47TWmB24w` (a Search Console property exists). `_dmarc` TXT (GoDaddy default, `p=quarantine`). No MX, no AAAA, no CAA, no DS (DNSSEC off). Probed `api.`, `app.`, `docs.`, `mail.`: none exist. The full zone file must still be exported in phase 1 to catch anything probing misses. |
| Email for the domain | None. tierratrace.in has no mailboxes. Form mail is sent from `info@rebellionllp.com` through Resend (domain verified there). Nothing to preserve at the DNS level. |
| Search | Indexed on Google. The domain name stays the same, so no Change of Address and no redirect map. |

## 2. Decisions to confirm with the owner before starting

1. **Workers with static assets** (recommended, same as rebellionllp.com) rather than Cloudflare Pages. Worker name `tierratrace-website`.
2. **Keep apex to `www` (308)** exactly as today, handled inside the Worker.
3. **Full DNS move** to Cloudflare (change nameservers at GoDaddy), not just a CNAME. Registrar stays at GoDaddy.
4. **Deploys:** Cloudflare Workers Builds (Git integration, deploys on merge to `main`, needs the owner to authorise the Cloudflare GitHub app on `RebellionLLP/TierraTraceWebsite`) or manual `npm run deploy`. Recommendation: Workers Builds, so merging a PR deploys like Vercel does today.
5. **Mail sender stays `rebellionllp.com`** (already verified in Resend). Do not add tierratrace.in to Resend unless the owner wants a separate sender later.

## 3. Phases

### Phase 0: freeze and snapshot (no changes)
- Claude: export what exists. GitHub: note the current `main` commit. Cloudflare: confirm `tierratrace.in` is not already a zone in the account.
- User: in the **`namojnamolabs` Vercel login**, screenshot or note Settings, Domains, Environment Variables (names only), Git settings and any Analytics/Speed Insights usage. Download the **GoDaddy DNS zone file** for tierratrace.in (GoDaddy, DNS, Export). Confirm DNSSEC is off.
- Exit check: zone file reviewed. Every record is accounted for in section 1, or added to the plan.

### Phase 1: code change (one PR on TierraTraceWebsite, branch `cloudflare-workers`, **no merge until phase 3 passes**)
Add:
- `worker/index.ts`: `fetch` handler that (a) 308-redirects `tierratrace.in` to `www.tierratrace.in` keeping path and query, (b) sends `POST /api/support` to the form handler and `GET` to 405, (c) otherwise serves `env.ASSETS.fetch(request)`.
- `wrangler.jsonc`: name `tierratrace-website`, `main: worker/index.ts`, recent `compatibility_date`, `workers_dev: false` (set true temporarily only if needed for testing), `preview_urls` as chosen, `assets: { directory: ./dist, binding: ASSETS, not_found_handling: single-page-application, run_worker_first: ["/api/*", "/"] }` (the `/` entry makes the apex redirect fire on the home page; other paths on the apex are handled by the same Worker hostname check). The `routes` block with the two custom domains stays commented out until phase 5.
- `public/_headers`: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security`, long immutable cache for `/assets/*`. (Vercel adds none of these today, so this is an improvement, not parity.)
- `package.json`: `wrangler` as a devDependency, scripts `dev:worker` (`npm run build && wrangler dev`) and `deploy` (`npm run build && wrangler deploy`). `tsconfig.json` `include` gains `worker`.

Change:
- `api/support.ts`: `POST(request, env = process.env)` and `sendEmail(..., env)` so the same file works under Workers (env passed in) and, until removed, under Vercel (default). Prefer the `cf-connecting-ip` header for the rate-limit key. Update the doc comment (secrets via `wrangler secret put`). No change to validation, origin check, honeypot or email text.
- `README.md`: replace Vercel instructions with Cloudflare (local dev, deploy, secrets).

Do not change: UI code, `api/_lib/validate.ts`, copy, assets.

Tests before merge:
1. `npx tsc --noEmit`, `npm run build`, `npm run lint`.
2. `wrangler dev` with a local `.dev.vars` (a throwaway key is fine, never the production key): `GET /` 200, deep link to a built asset, unknown path returns `index.html`, `GET /api/support` 405, `POST` with `{}` 422, `POST` with a bad `Origin` 403, valid POST with a fake key reaches the 502 path (no mail sent), apex `Host: tierratrace.in` returns 308 to `www`.

### Phase 2: deploy to Cloudflare without touching the live domain
- Claude: `npx wrangler deploy` from the PR branch to the Worker `tierratrace-website` (no custom domain yet).
- Claude sets secrets without ever printing them: `RESEND_API_KEY` (create a new Resend key `tierratrace-cloudflare-sending`, Sending access, domain rebellionllp.com, copied to the clipboard and piped into `wrangler secret put`), `SUPPORT_EMAIL_TO=info@rebellionllp.com`, `SUPPORT_EMAIL_FROM=TierraTrace <info@rebellionllp.com>`.
- Test on a temporary address: the Worker's `workers.dev` URL (enable `workers_dev` for the test, set `ALLOWED_ORIGINS` to include that URL for the test, then remove both). Check the home page, a few `#/` routes, Insights pages, images and fonts, `robots.txt`, favicon, and one real form submission that must arrive in `info@rebellionllp.com` (the owner confirms in the inbox).
- Exit check: site looks identical to production, form mail arrives, headers are present. Test-only settings removed.

### Phase 3: put DNS on Cloudflare while Vercel still serves the site (no outage)
- Claude: add `tierratrace.in` as a zone (Free plan). Recreate the **exact** existing records as **DNS-only**: apex `A 216.198.79.1`, `www CNAME 0bc2194e091a3e1c.vercel-dns-017.com`, the Google verification TXT, the `_dmarc` TXT, plus anything else from the zone file. Keep them DNS-only (grey cloud) so Vercel keeps issuing and serving its own certificates.
- User: at GoDaddy, change the nameservers for tierratrace.in to the two Cloudflare nameservers shown for the new zone. Disable DNSSEC first if it is on (it is off today).
- Claude: wait for the zone to become active, then verify from outside: apex and `www` still return 200 from Vercel, certificates valid, TXT records resolve, Search Console property still verified. If anything is wrong, set the nameservers back at GoDaddy.
- Exit check: zone active, site unchanged, owner happy. (This phase can be done days before the cutover.)

### Phase 4: merge the PR, enable auto-deploy
- User merges the TierraTraceWebsite PR (Claude cannot). Because Vercel auto-deploys `main`, this also redeploys Vercel once, harmlessly (the Vercel function code still works).
- If Workers Builds is chosen: user authorises the Cloudflare GitHub app; Claude connects the repo to the Worker (build command `npm run build`, deploy command `npx wrangler deploy`, production branch `main`).

### Phase 5: cutover (minutes, off-peak)
Order matters: a custom domain cannot be attached while a conflicting DNS record exists.
1. Claude: uncomment `routes` in `wrangler.jsonc` (custom domains `tierratrace.in` and `www.tierratrace.in`), commit through the PR flow or `wrangler deploy`.
2. Claude: in the Cloudflare zone delete the DNS-only apex `A` and `www` `CNAME`, then attach the two custom domains (or run `wrangler deploy`). Do this as one scripted step so the gap is a few seconds. Cloudflare issues the certificates.
3. Claude: turn on Always Use HTTPS. Leave other zone settings default. TLS 1.2 minimum.
4. Claude: verify immediately: `https://tierratrace.in` returns 308 to `https://www.tierratrace.in/`, `www` returns 200 from Cloudflare (`server: cloudflare`, no `x-vercel-id`), pages and assets load, security headers present, form works (owner sends one real test and confirms the inbox).
5. Rollback if it fails (target under 5 minutes): delete the custom domains, recreate the two Vercel records (`A 216.198.79.1`, `www CNAME 0bc2194e091a3e1c.vercel-dns-017.com`) in Cloudflare DNS. Vercel still has the domains attached until phase 7, so it will serve straight away.

### Phase 6: protect the form and tidy up
- Claude: add one Cloudflare rate-limiting rule on `POST /api/support` (the in-code limit is per isolate and best-effort only). Optional later: Cloudflare Turnstile on the forms.
- Claude: Search Console: the existing property keeps working because the verification TXT was copied. Submit a sitemap if one is added (none exists today: worth adding `sitemap.xml` and a `Sitemap:` line in `robots.txt`, as a separate small PR). Request indexing for the home page.
- Claude: update the handoff docs and the README; remove any leftover Vercel references.

### Phase 7: retire Vercel (only after about 14 quiet days)
- User, in the `namojnamolabs` Vercel login: remove `tierratrace.in` and `www.tierratrace.in` from the `tierra-trace` project, then delete the project (and turn off the GitHub integration).
- User (or Claude in the Chrome login): delete the unused `tierra-trace-website` project and its three environment variables, and remove the now-unneeded `tierratrace-vercel-sending` Resend key.
- Claude: remove the Vercel-only default in `api/support.ts` (`process.env` fallback) and the `declare const process` shim, in a small cleanup PR.

## 4. Who does what

| Step | Claude | User |
| --- | --- | --- |
| Export GoDaddy zone, screenshot Vercel settings | | yes |
| Code PR, tests, Worker deploy, secrets, Cloudflare zone and DNS, custom domains, HTTPS, rate-limit rule, verification | yes | |
| Change nameservers at GoDaddy | | yes (Claude cannot log in there) |
| Merge PRs | | yes (Claude must not merge) |
| Authorise Cloudflare GitHub app | | yes |
| Vercel dashboard changes in the `namojnamolabs` login, email verification codes | | yes |
| Confirm test mail in `info@rebellionllp.com` | | yes |

## 5. Risks and how they are covered

- **Origin allow-list:** the form only accepts `https://www.tierratrace.in` and `https://tierratrace.in`. Any test host must be added through `ALLOWED_ORIGINS` and removed afterwards. Forgetting this looks like a "couldn't send" error.
- **Wrong Vercel team (what caused the email mix-up on 2026-12-22):** always confirm which Vercel login owns `tierratrace.in` before changing anything there. It is `namojnamolabs-2979s-projects`, project `tierra-trace`.
- **Certificates during phase 3:** records must stay DNS-only until phase 5, or Vercel cannot renew its certificate and the site breaks.
- **Gap during record swap:** seconds, scripted. Do it when traffic is low.
- **Nameserver caching:** resolvers may use old GoDaddy nameservers for up to 48 hours. During that window both old and new nameservers return the same working answer (phase 3 keeps records identical), so users see no change.
- **Rate limiting:** in-memory per isolate is weaker than on a single server. The Cloudflare rule in phase 6 is the real control.
- **Secrets:** never paste keys into chat or into forms by hand; use the clipboard piping into `wrangler secret put` and rotate if one is ever shown.
- **Hash routing:** URLs like `/#/contact` are handled entirely in the browser, so no per-route server rules are needed.
- **Free-plan limits:** Workers Free allows 100,000 dynamic requests per day; static asset requests are not counted. Form posts are tiny, so this is far above need.

## 6. Done when

- `tierratrace.in` and `www` are served by Cloudflare (no `x-vercel-id`), apex redirects to `www`.
- Form mail arrives in `info@rebellionllp.com` from the Cloudflare Worker.
- Nameservers are Cloudflare's, Search Console still verified.
- Vercel projects and unused Resend keys are removed, and the README describes Cloudflare.
