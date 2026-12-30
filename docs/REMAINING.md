# Remaining tasks

## Needs your answer
- The items in `docs/UNVERIFIED.md`, especially the 2027 dates and rates and the countdown date.
- Confirm the portal addresses: Register Now → https://gan-izzy-portal.vercel.app/signup, Parent Login → https://gan-izzy-portal.vercel.app/login, Staff Member Application → https://gan-izzy-portal.vercel.app/staff-application. Moving the portal to a camp domain (e.g. register.ganizzy.info) only means changing `NEXT_PUBLIC_PORTAL_URL`.
- Larger original photos (Google Drive is fine) to show bigger images.

## Must happen before www.ganizzy.info points to the new site
Done (Dec 30, 2026): Winter camp registration link removed (page says "Winter 2027 dates coming soon"); the PDFs copied into `public/files` (the health form into the portal's `public/files`); search engines list the site only on www.ganizzy.info (test addresses send `X-Robots-Tag: noindex`), so no setting is needed after the move.
Still open: ChabadOne must point ganizzy.info to Vercel. The galleries load photos from ChabadOne's photo server (w2.chabad.org) and the videos from its video host (www1.clhosting.org): they keep working only while the ChabadOne account stays open.

## Set up when deploying (see docs/DEPLOY.md)
- New GitHub repository and a new Vercel project for this site (separate from the portal).
- `RESEND_API_KEY` so the contact and tour forms can email the office. Without it, the forms say "could not be sent, please call…". The sending address (`EMAIL_FROM`) must be on a domain verified in Resend.
- Optional: Cloudflare Turnstile keys for an extra "I'm human" check on the forms.

## Suggested (not done, waiting for your OK)
- A full automated accessibility audit with axe-core (needs one new test-only library), plus a Lighthouse run on the live preview.
- Add social media links if the camp has accounts.
