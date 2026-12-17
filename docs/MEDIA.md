# Media

## Photos in the design (`public/photos/`, 24 files)
Real Gan Izzy photos from the old site's **CGI Summer Day Camp 2026** gallery. The list of which photo
came from which original address is in `src/data/photo-sources.txt`, and the descriptions are in `src/data/photos.ts`.
They are small (about 200 pixels), the only size the old site offers, so the design shows them as
small printed "snapshots". No stock photos, no AI images, nothing from other camps.

## Photo galleries (`src/data/galleries.json`)
All 13 old galleries, 2,936 photos, newest first. The pages show them straight from ChabadOne's photo
server (w2.chabad.org). Rebuild the list from a new export with `node scripts/extract-galleries.mjs <export.md>`.

Since Dec 17, 2026 the two 2026 galleries show the camp's Google Photos albums instead (links in each gallery's
`googleAlbums`; Mini Gan Izzy is five weekly albums in one gallery). Their photos are large, so clicking one opens a
viewer. The older galleries only have small photos, so they don't open a viewer (Rabbi Lezell's request). Google
photos load with `referrerPolicy="no-referrer"`, because Google refuses some requests that name our site.
If the camp adds photos to an album, the photo list in galleries.json has to be fetched again.

| Gallery | Photos | New page |
|---|---|---|
| Summer Day Camp 2026 | 250 | /photos/summer-day-camp-2026 |
| Mini Gan Izzy Summer Day Camp 2026 | 250 | /photos/mini-gan-izzy-summer-day-camp-2026 |
| Summer Day Camp 2025 | 250 | /photos/summer-day-camp-2025 |
| Summer Day Camp 2024 | 250 | /photos/summer-day-camp-2024 |
| Summer Day Camp 2023 | 250 | /photos/summer-day-camp-2023 |
| Summer Day Camp 2022 | 250 | /photos/summer-day-camp-2022 |
| Summer Day Camp 2021 | 250 | /photos/summer-day-camp-2021 |
| Summer Day Camp 2019 | 250 | /photos/summer-day-camp-2019 |
| Summer Day Camp 2018 | 250 | /photos/summer-day-camp-2018 |
| Summer Day Camp 2017 | 250 | /photos/summer-day-camp-2017 |
| Summer Camp (undated) | 250 | /photos/summer-camp |
| Winter Day Camp 2019 | 108 | /photos/winter-day-camp-2019 |
| Winter Day Camp 2022 | 78 | /photos/winter-day-camp-2022 |

## Videos (`site.videos` in `src/site.config.ts`)
- Promo video: https://www1.clhosting.org/media/av/1068/mXmh10688053.mp4 (150 MB)
- Summer camp slideshow: https://www1.clhosting.org/media/av/1000/xajg10006189.mp4 (296 MB)

They only download when someone presses play. The old `http://` links no longer work for the slideshow; `https://` does.

## Documents (`src/data/downloads.ts`)
First Day photo sign, health form, Six Flags packing list, ten Summer 2026 schedules: still on the old site (see docs/REMAINING.md).

## Not used
- Old home-page banner and icon buttons (text baked into images).
- 2025 schedule images, Mini weekly schedule images, flyers (images of text, past dates).
- The "Image result for gan izzy promo" YouTube thumbnail on the old Promo page (source not confirmed as Gan Izzy's).
