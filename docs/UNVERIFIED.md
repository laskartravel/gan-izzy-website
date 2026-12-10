# Information to confirm before launch

Everything on the new site was copied from the old www.ganizzy.info. These items were outdated,
conflicting, or not checkable there. Each one says what the new site shows now and the file to change.

## Conflicting on the old site

1. **Office phone extension.** The old footer says "215-497-9925 ext:13"; About, Communication and Contact say "Ext. 2". The new site uses **ext. 2** everywhere (`src/site.config.ts`, `phoneExt`).
2. **Ages.** About Our Camp: "boys 5 - 11, girls ages 5 - 13". Our Divisions: "Entering Preschool – Age 13", Senior Division "Grades 3–7". Registration: boys entering 7th grade must email the office first. The new home page says "Ages 3 to 13" and lists the divisions as written. Is that right?
3. **Mini Gan Izzy dates.** Main camp: June 22 – July 24, 2026. The Mini Gan Izzy flyer and registration say June 25 – July 24. The Mini page mentions June 25 as "listed on the flyer".
4. **Door-to-door busing deadline.** Dates & Rates and Transportation say $70/week before **April 15**. Registration Part 2 says before **May 18**. The new site shows April 15.
5. **Registration Part 2 deadline.** "before May 15th" (Part 1) vs "before May 18th" (Part 2). Not shown on the new site.
6. **Scholarship donation amounts** ($370 a week, $680, $990, $1,610) don't match the 2026 tuition. They aren't shown on the new site, but the old donation form still uses them.
7. **Scholarship application tax years.** The form mixes 2024 and 2025 tax returns. It isn't copied, only linked.

## Outdated

8. **All dates and rates are Summer 2026.** The new site shows them with a note: "last summer's dates and rates; Summer 2027 … will be posted soon". Send the 2027 numbers and change `src/data/season.ts` (set `isPast: false`).
9. **Countdown.** Only the summer countdown is shown (the winter one was removed, Dec 10, 2026). It says "Dates coming soon" until the Summer 2027 first day is set (`summerCountdown` in `src/site.config.ts`).
10. **Summer schedules.** The ten Summer 2026 schedule PDFs are now copied into `public/files/schedules` (main camp weeks 1–5, Mini Gan Izzy weeks 1–5, checked by opening each one).
11. **Six Flags late night (July 7, 2026)** and **Summer Family FUN (July 16, 2026)**: past events, left out.

## Not checkable from the old site

12. **Scholarship fund.** "The scholarship fund of the Jewish Federation of Greater Philadelphia…": still accurate?
13. **"Part of the largest and fastest growing network of Jewish day camps in the world"**: kept from the old About page. OK to keep?
14. **Trip list.** Shown as "places Gan Izzy campers have gone include…" (from Activities & Adventures). Still current? Spelling corrected to "Six Flags Great Adventure".
15. **Lunch included in tuition, kosher, daily snacks**: still true for 2027?
16. **Testimonials.** Six quotes signed with initials (YG, IH, LW, EC, PW, HH), shortened; no dates on the old site.
17. **Photo galleries.** Every gallery shows exactly 250 photos (two winter ones fewer), so the old site may cap galleries at 250. Larger originals were not available (the old site exposes about 200-pixel copies).
18. **Photo descriptions** (for screen readers) were written by looking at each photo; no names are used.
19. **Videos.** Two videos from the old site's video host (150 MB and 296 MB). Their content and year were not reviewed.
20. **Privacy policy.** The old one was ChabadOne's generic text (Facebook data deletion, Chabad.org as provider). A short factual policy about this website was written instead; it needs the camp's review.
21. **Logo.** Done: the Camp Gan Izzy logo (sent Nov 26) is in the header, footer and browser tab; the site's orange and navy match it.
22. **Hebrew School** link (funhebrewschool.com) kept from the old menu. Still the right site?
23. **No social media accounts** were linked anywhere on the old site. Add them if they exist.
