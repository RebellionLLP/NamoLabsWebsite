# Rebellion website

Next.js 14 (App Router) site for rebellionllp.com, deployed to Cloudflare Workers
with the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare).

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

Copy `.env.example` to `.env.local` for the contact and careers forms.

## Deploy

```bash
npx wrangler login      # once, with the account that owns rebellionllp.com
npm run preview         # build and run in the Workers runtime locally
npm run deploy          # build and deploy the `rebellion-website` Worker
```

`wrangler.jsonc` attaches `rebellionllp.com` and `www.rebellionllp.com` as custom
domains. Set secrets with `npx wrangler secret put RESEND_API_KEY` (never commit them).
