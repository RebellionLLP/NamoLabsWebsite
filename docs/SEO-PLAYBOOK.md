# SEO playbook: Rebellion (rebellionllp.com)

How to deploy, set up Google Search Console, and make Google connect the name "Rebellion" with this company. For the history of the Namo Labs move, see `HANDOFF-seo-rebrand.md`.

## 1. Deploy and check

1. `npx wrangler login` (once, with the Cloudflare account that owns rebellionllp.com)
2. `npm run deploy`
3. `npm run seo:audit -- https://rebellionllp.com` must end with "No problems found."
4. `curl -sI https://www.rebellionllp.com/about` must show `308` and `location: https://rebellionllp.com/about`.

Update the date in `app/sitemap.ts` when you change a page.

## 2. Google Search Console

The handoff notes say both domains were verified on 2026-12-21, the sitemap was submitted, and a Change of Address from namolabs.in was filed. Check each step below and only do what is missing.

1. **Verify.** Open https://search.google.com/search-console. If `rebellionllp.com` is not listed, choose Add property, Domain, enter `rebellionllp.com`, and copy the TXT record. In Cloudflare: DNS, Add record, type TXT, name `@`, paste, save. Then press Verify. A `google-site-verification` TXT record already exists; do not delete it.
2. **Sitemap.** Sitemaps, enter `https://rebellionllp.com/sitemap.xml`, Submit. It should read "Success" with 9 pages. If it was submitted before, submit it again after this deploy: it now lists five new pages.
3. **Request indexing.** Paste `https://rebellionllp.com/` in the top search bar, press Test live URL, then Request indexing. Repeat for `/about`, `/services`, `/products`, `/research`, `/careers` and `/contact`. There is a small daily limit.
4. **Structured data.** Test the homepage at https://search.google.com/test/rich-results and https://validator.schema.org. Google's tool may list only Organization or Breadcrumbs; WebSite has no rich result of its own.
5. **Old domain.** On the `namolabs.in` property, check that Settings, Change of Address is still active. Keep that domain and its redirect for at least a year.

Look again after 1 week (Pages: are all 9 indexed?), then monthly (Performance: filter queries containing "rebellion").

## 3. What to expect

- **"Rebellion LLP"** is a realistic first-place target, usually within weeks of indexing.
- **"Rebellion" alone** is an ordinary word and the name of larger, older organisations, including the UK game studio at rebellion.com. A good site does not win it by itself. Aim first for "Rebellion LLP", "Rebellion technology", "Rebellion TierraTrace" and "Rebellion BluPay".
- **Sitelinks and the site name** are chosen by Google. The page structure and WebSite data support them; nobody can switch them on.

## 4. Make every profile say the same thing

Use this block word for word everywhere:

> **Name:** Rebellion (legal name: Rebellion LLP)
> **Website:** https://rebellionllp.com
> **Tagline:** Driving Technology for mankind
> **About:** Rebellion LLP is an Indian technology services and product company in fintech, climate, blockchain, payments and research. Makers of TierraTrace and BluPay.
> **Email:** info@rebellionllp.com
> **Logo:** `public/brand/rebellion-logo-square.png`

### This week: fix what already exists

- [ ] **LinkedIn** (linkedin.com/company/rebellion1). Public data still shows the website as namolabs.in and the founding year as 2026; this site says 2023. Set the website, confirm the year, and correct the address (postcode 629403 is not in Chennai). Add "Rebellion LLP" to the first line of About. If it is available, claim the custom address `rebellion-llp`, then update `socials` in `lib/site-content.ts`.
- [ ] **LinkedIn, team.** Everyone lists Rebellion as their employer by choosing the company page, not by typing the name.
- [ ] **TierraTrace LinkedIn page and tierratrace.in.** Say "TierraTrace by Rebellion" and link to https://rebellionllp.com/products.
- [ ] **GitHub** (github.com/RebellionLLP). The public email is still info@namolabs.in and the website is blank. Fix both, add the description, and verify the domain.

### This month: add authoritative sources

- [ ] **LLP registration (MCA).** Check that the public record reads "Rebellion LLP", with the current address.
- [ ] **Crunchbase**: a company profile, with TierraTrace and BluPay as products.
- [ ] **Startup India (DPIIT)**, if the LLP qualifies.
- [ ] **Google Business Profile**, only if customers can visit you or you visit them. Google does not allow profiles for online-only businesses.
- [ ] **X, Instagram, YouTube**: open one only if someone will post there. Then add it to `socials`, which updates the footer and the structured data together.
- [ ] **Bing Webmaster Tools**: import the site from Search Console.

### Every month: earn mentions

- [ ] Publish one real piece of work on `/research` or LinkedIn: a TierraTrace pilot, a BluPay test, a technical note. Link it to the matching page.
- [ ] Ask partners, clients, colleges and event organisers who mention you to write "Rebellion LLP" and link to the homepage.
- [ ] Talk to the trade press about the products. Independent coverage does the most for a knowledge panel.

Do not buy links, create a Wikipedia page about yourselves, or add reviews, awards or customers that are not real.

## 5. Rules in the code

- `lib/seo.ts` holds all metadata and structured data. Every new page uses `pageMetadata()` and goes in `app/sitemap.ts`.
- Structured data contains only facts shown on the site. The old price range, opening hours and unowned social profiles were removed.
- `/admin` and `/task` are noindex. That hides them from search but does not protect them: the admin password is in the public JavaScript. Put both behind Cloudflare Access.
