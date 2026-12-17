import data from "./galleries.json";

// The photo galleries, newest first. Most are the old site's small photos (about 200 pixels, on
// w2.chabad.org). Galleries with googleAlbums use the camp's shared Google Photos albums instead
// (Summer 2026 and the five Mini Gan Izzy 2026 weeks in one gallery, Dec 17, 2026): those photos
// are large, so they can be opened full size.
export type Gallery = (typeof data)[number];
export const galleries: Gallery[] = data;

export function findGallery(slug: string) {
  return galleries.find((g) => g.slug === slug);
}

/** Google Photos makes any size from the same address: a small cropped one for the grid… */
export function thumbnail(g: Gallery, src: string) {
  return g.googleAlbums.length ? `${src}=w400-h300-c` : src;
}

/** …and a big uncropped one for the photo viewer (Google Photos galleries only; the old site's
 * photos are too small to open). */
export function fullSize(src: string) {
  return `${src}=w1600-h1600`;
}

/** A friendly name: "Summer Day Camp 2026" rather than the old "CGI Summer Day Camp 2026". */
export function galleryName(g: Gallery) {
  return g.title.replace(/^CGI /, "").replace("MINI GAN IZZY", "Mini Gan Izzy").replace(/^winter/, "Winter");
}
