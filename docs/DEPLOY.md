# Updating and deploying the website

## Run it on a computer
```
npm install
npm run dev            # http://localhost:3000
```

## Change the content
| To change… | Edit |
|---|---|
| Phone, email, address, director, portal and form links, countdown date | `src/site.config.ts` |
| Dates, hours, rates, busing, care, payment policy, winter camp | `src/data/season.ts` |
| Divisions, activities, trips, testimonials, FAQ | `src/data/content.ts` |
| Menu | `src/data/nav.ts` |
| Old-site redirects | `src/data/redirects.ts` |
| Photos used in the design | `public/photos/` + `src/data/photos.ts` |

## Check before publishing
```
npm run typecheck
npm test                                  # unit tests
npm run build
PLAYWRIGHT_CHROMIUM=/path/to/chromium npm run e2e   # browser tests (or run `npx playwright install` once)
```

## First deploy (not done yet: waiting for approval)
1. Create a new GitHub repository (e.g. `laskartravel/gan-izzy-website`) and push this folder.
2. In Vercel: **Add New → Project**, import that repository. Framework: Next.js; no other settings.
3. Environment variables (Settings → Environment Variables):
   - `RESEND_API_KEY`: so the forms can send (the portal's Resend account can be reused)
   - `EMAIL_FROM`: e.g. `Gan Izzy Day Camp <rl@jewishcenter.info>` (domain must be verified in Resend)
   - `CONTACT_TO`: who gets the messages (defaults to rl@jewishcenter.info)
   - optional: `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`
   - optional: `NEXT_PUBLIC_PORTAL_URL` if the portal moves to its own domain
4. Deploy and review the `*.vercel.app` preview. Preview copies tell search engines not to list them.

## Switching www.ganizzy.info to the new site (only after docs/REMAINING.md is done)
1. Vercel project → Settings → Domains → add `www.ganizzy.info` and `ganizzy.info` (redirect the bare domain to www).
2. In Cloudflare DNS for ganizzy.info, point the records to Vercel as Vercel shows (CNAME `www` → `cname.vercel-dns.com`, A `@` → Vercel's IP). Set them to "DNS only" (grey cloud).
3. Test a few old addresses (see docs/URL-MAP.md) and the forms.
6. To undo: point the DNS records back to the old values (write them down before changing).

## After launch
Every push to the `main` branch publishes automatically. Submit `https://www.ganizzy.info/sitemap.xml` in Google Search Console.
