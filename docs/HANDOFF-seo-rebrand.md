# Handoff: finish moving Google from "Namo Labs" to "Rebellion"

Written 2026-12-21. A new Claude session should read this whole file, then continue at **"What is left"**.

## 1. Context: how we got here

- The company was **Namo Labs**, site at **namolabs.in** (Next.js, hosted on Vercel, DNS at GoDaddy). It is now **Rebellion LLP**, site at **https://rebellionllp.com**.
- Owner: Namoj Periakumar (Founder & CEO). GitHub org: `RebellionLLP`, repo `RebellionLLPWebsite`. Commits must be authored by the user only: no Claude, Co-Authored-By or "Generated with" lines. Never push to `main`; open a PR and let the user merge.
- Hosting: Cloudflare Worker `rebellion-website` (Next 14 + `@opennextjs/cloudflare@1.14`), custom domains `rebellionllp.com` and `www`. Deploy with `npx opennextjs-cloudflare build` then `npx opennextjs-cloudflare deploy`. Vercel project was deleted by the user. Supabase is gone.
- DNS: both domains are on Cloudflare (nameservers `rex.ns.cloudflare.com`, `ursula.ns.cloudflare.com`), registrar still GoDaddy.
  - rebellionllp.com zone `9ac51967fca41f5a869e67971b7031c2`. Always Use HTTPS is on.
  - namolabs.in zone `0c6f240c235958add0482be3234bbe8f`. A single redirect rule 301s `namolabs.in` and `www` to `https://rebellionllp.com` **plus the same path and query**. Placeholder proxied A records `192.0.2.1` make the rule fire. Mail records (GoDaddy MX/SPF/DKIM) are kept DNS-only. Do not touch them.
- Mail: GoDaddy mailbox `info@rebellionllp.com`. Resend sends the contact form (domain verified, secrets on the Worker: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `CAREERS_TO_EMAIL`).
- Expiry: rebellionllp.com 2027-12-21, namolabs.in 2027-06-03. GoDaddy auto-renew is off for both. **If namolabs.in lapses, the redirect dies and Google loses the move signal, so keep it renewed for at least a year or two.**
- Admin pages (`/admin/*`: offer letter, completion certificate) exist but have a hardcoded client-side password. Known issue, out of scope here.

## 2. The problem

Google still shows "Namo Labs" and namolabs.in sitelinks ("Apply", "About Us", "Contact Us") for the brand. That is Google's cached index, not the live site. The live site is already Rebellion everywhere that matters.

## 3. Audit results (verified 2026-12-21)

- Homepage `<title>`: "Rebellion — Driving Technology for mankind". No "Namo Labs" text in the served homepage HTML.
- `og:site_name` = "Rebellion". `WebSite` and `Organization` JSON-LD say "Rebellion".
- sitemap.xml and robots.txt are on rebellionllp.com. Sitemap lists `/`, `/about`, `/privacy`, `/terms`.
- Remaining "Namo Labs" strings in the repo were only in `PRODUCT.md`, `.env.example` and `public/llms.txt` (a dead `github.com/NamoLabsIndia` link).
- `github.com/RebellionIndia` (used in schema and footer) **404s**. The real org is `github.com/RebellionLLP`.
- **The real gap:** namolabs.in 301s every path to the same path on the new domain, but the new site has no `/apply`, `/contact`, `/team` or `/careers`. They resolved to rebellionllp.com and returned 404. `/about` works. Google's "Apply / Contact Us" sitelinks point at exactly these.

## 4. What this branch (`seo-rebrand`) changes

1. `next.config.mjs`: replaced stale redirects (which pointed to pages that no longer exist) with 301s: `/apply`, `/careers/*`, `/team` go to `/about`, and `/contact` goes to `/`.
2. `app/layout.tsx`: `WebSite` gets `@id`, `alternateName: ["Rebellion LLP"]` and a `publisher` link. `Organization` gets `@id`, `alternateName` and `legalName: "Rebellion LLP"`. GitHub `sameAs` now `RebellionLLP`.
3. `lib/site-content.ts`: footer GitHub link now `RebellionLLP`.
4. `public/llms.txt`: GitHub link fixed and "formerly Namo Labs (namolabs.in)" added so AI crawlers learn the rename.
5. `.env.example` and `PRODUCT.md`: Namo Labs / namolabs.in replaced with Rebellion / rebellionllp.com.

After merge, deploy (see section 1) so the redirects and schema go live.

## 5. What is left (needs the user's Google account)

I cannot do these. Search Console needs the user's login and verification.

1. **Verify both properties in Google Search Console as Domain properties.** `rebellionllp.com` and `namolabs.in` (DNS TXT record). Add the TXT in Cloudflare DNS of each zone, DNS-only. Adding a TXT record is a zone change, so ask the user first.
2. **Change of Address:** Search Console, property `namolabs.in`, Settings, Change of Address, pick `rebellionllp.com`. Google requires domain-level properties, 301s in place, and may ask for the `www` and non-www variants to be verified too. It checks a sample of top URLs. Do this **after** the section 4 changes are deployed. It can be cancelled for 180 days.
3. **Submit** `https://rebellionllp.com/sitemap.xml` under Sitemaps on the new property.
4. **Request indexing** (URL Inspection) for `/`, `/about`, `/privacy`, `/terms`.
5. **Outdated Content Removal tool** (google.com/webmasters/tools/removals): only for namolabs.in pages that still show old snippets. It does not apply to pages that 301, so expect Google to update those on its own within days to weeks. Do not expect it to be instant.
6. **Do not** let namolabs.in lapse or remove the redirect rule. Removing it would break the move.

## 6. Research notes

- Google's Change of Address help says: use it only for moving to a different domain (not http to https, not www changes); the tool works at domain level; put 301s in place **before** submitting; it validates the redirects of the top few URLs; the request can be cancelled for 180 days. Newer guidance asks to verify all host variants (www, non-www, subdomains).
- Redirect to the **matching** page where one exists. Where an old page has no equivalent (`/apply`, `/team`, `/careers`, `/contact`), redirect to the closest relevant page. Mass-redirecting everything to the homepage is treated like soft 404s. We now do per-page mapping for the old pages we know of. Old paths we did not discover (the Wayback Machine was offline when I tried) may still 404. Ask the user to export the **Pages** and **Performance** reports from the old namolabs.in Search Console property, then map any remaining URLs.
- Site name and sitelinks come from Google's own systems. `WebSite` structured data with `name` and `alternateName` is the signal Google documents for site names. Sitelinks cannot be edited directly; they update after recrawl.
- Web search found no live namolabs.in results, so I could not capture exactly what Google shows today. Check by hand: search `site:namolabs.in`, `Namo Labs`, `Rebellion LLP`.

## 7. Open questions for the user

- Are `linkedin.com/company/rebellion`, `twitter.com/rebellion`, `instagram.com/rebellion` really Rebellion LLP's accounts? They return 200, but "rebellion" is a common name and they may belong to someone else. They are in `sameAs` schema and the footer. Wrong handles hurt brand association. Get the real URLs.
- Is the Search Console login the same Google account that owns the old namolabs.in property?
- Should `/apply` and `/team` become real pages later? A real Apply page would beat a redirect.
