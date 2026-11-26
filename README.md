# Gan Izzy Day Camp: public website

The public website for Gan Izzy Day Camp of Bucks County (Newtown, PA). Next.js 15, TypeScript, Tailwind CSS.

This is **separate from the registration and payments portal** (gan-izzy-portal). This site only links to it
(Register Now, Parent Login, Staff Login); it has no accounts, payments or database.

- Content and settings: `src/site.config.ts`, `src/data/`
- Forms: Contact and Schedule a Tour are emailed to the office (Resend). If email isn't set up or fails, the
  form says so and shows the phone number; it never pretends to send. Spam protection: a hidden field, a time
  check, and optional Cloudflare Turnstile.
- SEO: page titles and descriptions, canonical links, `sitemap.xml`, `robots.txt`, and permanent redirects
  from every old ganizzy.info address.

Docs: [deploy & update](docs/DEPLOY.md) · [content inventory](docs/CONTENT-INVENTORY.md) ·
[old → new URLs](docs/URL-MAP.md) · [media](docs/MEDIA.md) · [to confirm](docs/UNVERIFIED.md) ·
[remaining tasks](docs/REMAINING.md) · [reference review](docs/REFERENCE-REVIEW.md)
