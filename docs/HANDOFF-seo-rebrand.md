# Handoff: finish moving Google from "Namo Labs" to "Rebellion"

Written 2026-12-21, updated 2026-12-22. A new Claude session should read this whole file, then continue at **section 6 (To do)**.

**Goal (user's words):** remove Namo Labs from Google completely, so that even a search for "Namo Labs" shows nothing of theirs, and everything shows Rebellion.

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

## 4. What Google shows today (checked in Chrome, 2026-12-22)

Search for "Namo Labs" (google.com, hl=en, gl=in) shows, among other things:
- **Own, old site:** namolabs.in home ("One engineering team across fintech..."), /about, /careers (title "Careers | Rebellion LLP - Namo Labs"), /careers/apply, plus Apply/About image results. Search Console also lists indexed old pages /research/ai and /insights/nist-pqc-standards-ml-kem-ml-dsa-explained.
- **Own, other site:** tierratrace.in snippet: "At Namo Labs, we build TierraTrace...". Its code (GitHub RebellionLLP/TierraTraceWebsite) said Namo Labs in 14 files.
- **Own, third party:** a LinkedIn company page "Namo Labs" (990+ followers, website field namolabs.in). Also an image result "Namo Labs Edition - By Namoj Periakumar" (source unknown).
- **Google AI Overview** describing Namo Labs as a Chennai deep-tech firm, built from the above.
- **Not theirs, cannot be removed:** namolabs.org / namolabs.org ("Namo Labs | AI-Powered Financial Research", a different company), Nammos Labs, NmoLab, and the NaMo Semiconductor Laboratory at IIT Bhubaneswar.

**Honest limit:** the string "Namo Labs" will never be empty on Google, because other companies use the name. The achievable goal is that **nothing of the user's** appears for it: old domain gone, own sites rebranded, third-party profiles renamed.

## 5. Done so far

Rebellion site (this repo)
- PR #10 merged and deployed 2026-12-21: 308 redirects for old pages (/apply, /careers/*, /team to /about; /contact to /), WebSite/Organization schema (alternateName Rebellion LLP), dead GitHub links fixed, llms.txt.
- Verified live after deploy: namolabs.in/apply|careers|team|contact all land on 200 pages on rebellionllp.com.
- Branch seo-namolabs-cleanup: removes "formerly Namo Labs" from llms.txt (it linked the old name to the new one, against the goal) and updates this file.

Google Search Console (user's Google account, signed in in Chrome)
- Domain properties verified by TXT record (added in Cloudflare DNS, both zones, comment "Google Search Console verification"; **do not delete these records**): rebellionllp.com, namolabs.in.
- Sitemap https://rebellionllp.com/sitemap.xml submitted.
- Indexing requested for rebellionllp.com/ and /about (also /privacy and /terms; user said to ignore those, harmless).
- **Change of Address namolabs.in to rebellionllp.com submitted 2026-12-21** (validation: homepage 301 OK, both sites verified; warning only for old URLs with no equivalent: /research/ai, /insights/nist-pqc-...). Can be cancelled for 180 days. Do not cancel.
- **Temporary removal filed 2026-12-22** on the namolabs.in property: "Starts with https://namolabs.in/", covers www/non-www and http/https, hides the old site from Google Search for about 6 months. Cancel only from Search Console, Removals.

TierraTrace site
- PR https://github.com/RebellionLLP/TierraTraceWebsite/pull/4 (not merged, not deployed): replaces Namo Labs with Rebellion in 14 files, email to info@rebellionllp.com, links to rebellionllp.com. Build passes.
- Other org repos scanned: no Namo Labs text in DAFS, DAFSWebsite, QSCLWebsite, QSCL_VPN, Ownly, TierraTraceStudio. TierraTrace (private) has Namo Labs in README.md, AGENTS.md, docs, render.yaml, scripts/deploy-demo.sh (not public search-facing, not changed). TheLabyProject only has the old name in Android package ids (not visible to Google, not changed).

## 6. To do (in order)

**A. User, now**
1. Merge Rebellion PR seo-namolabs-cleanup, then deploy (npx opennextjs-cloudflare build then deploy).
2. Merge TierraTraceWebsite PR #4 and deploy that site. Find out where tierratrace.in is hosted (the repo has an api folder, probably Vercel or Cloudflare). Then in Search Console add tierratrace.in as a Domain property (TXT record in whichever DNS hosts it) and Request indexing for its homepage, so the "At Namo Labs" snippet is replaced.
3. **LinkedIn:** the company page "Namo Labs" ranks for the name. As page admin, rename it to Rebellion LLP, set website to https://rebellionllp.com, update tagline and About. Renaming keeps the 990+ followers. Also update the founder profile and any employees' "Namo Labs" job entries.
4. Rename or replace in the same way: Instagram, X, YouTube, GitHub profile bios, Crunchbase or other directory listings, Google Business Profile or Maps if one exists, email signatures, invoices, the Resend and GoDaddy account names, job-board posts (Naukri, Internshala, Wellfound and so on), press mentions. Ask the owners of external mentions to edit.
5. Tell Claude what the "Namo Labs Edition - By Namoj Periakumar" image is and where it lives.
6. Send the real LinkedIn, X and Instagram URLs for Rebellion (GitHub issue #11) so the footer and sameAs schema stop pointing at unconfirmed handles.
7. Keep namolabs.in renewed (expires 2027-06-03) and its Cloudflare redirect rule and TXT record in place. Turn on GoDaddy auto-renew for both domains.

**B. Claude, in a new session (after A1 and A2)**
1. Re-check in Chrome: search "Namo Labs", "namolabs.in", "site:namolabs.in", "Rebellion LLP", "Rebellion TierraTrace". Log what still shows.
2. Search Console, rebellionllp.com: confirm sitemap read, look at Pages report; request indexing for / and /about again after the deploy of A1 (done once).
3. Search Console, namolabs.in: check Change of Address status and the Removals entry; list any old URLs still indexed (Pages report) and make sure each 301s or 404s (the old /research/*, /insights/* paths 404 on the new domain, which is fine).
4. Bing: the namolabs.in zone has a Bing verification CNAME. In Bing Webmaster Tools use Site Move (Change of Address) from namolabs.in to rebellionllp.com and submit the new sitemap; add IndexNow if wanted. Needs the user logged in.
5. If a Google AI Overview or Knowledge Panel still names Namo Labs after the above: claim the knowledge panel if one appears and use its "Suggest edits"; use Google's "Report a legal issue" or feedback link only for wrong information.
6. After TierraTrace redeploy: check the tierratrace.in snippet, then run the same for any other public property found in step 1.

## 7. Timeline expectations

Hours to days: homepage and the redirected pages re-crawled; temporary removal hides old namolabs.in results (check within a day).
Weeks: Change of Address moves ranking signals, old sitelinks and titles are replaced; AI Overview updates after the index does.
Up to about 6 months: the temporary removal expires on its own. By then the 301s and Change of Address (kept for at least a year) should have dropped the old URLs for good. **Renew namolabs.in so the redirect keeps working.**

## 8. Research notes

- Change of Address (Google help): domain-level only; needs 301s from old to new; checks homepage plus a sample of URLs; cancellable for 180 days; verify both properties.
- Temporary removal hides URLs from Search for about 6 months; it does not delete them from the index. The 301s plus Change of Address are what make the removal permanent.
- Redirect old pages to their matching page where one exists. Old pages with no equivalent (research and insights articles) return 404 on the new domain, which is the correct way for them to leave the index.
- Site names and sitelinks are chosen by Google and cannot be edited; they update after re-crawl. WebSite structured data (name, alternateName) is the documented signal.
- Third-party results (LinkedIn, directories) change only when their owners edit them; Google then re-crawls.

## 9. Open questions

- Is the LinkedIn "Namo Labs" company page administered by the same Google/LinkedIn user? (needed for A3)
- Where is tierratrace.in hosted and who controls its DNS?
- Real Rebellion LinkedIn, X and Instagram URLs (issue #11).
