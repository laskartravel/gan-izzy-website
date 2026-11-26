import data from "./galleries.json";

// The old site's photo galleries (camp photos hosted with the old site, newest first).
export type Gallery = (typeof data)[number];
export const galleries: Gallery[] = data;

export function findGallery(slug: string) {
  return galleries.find((g) => g.slug === slug);
}

/** A friendly name: "Summer Day Camp 2026" rather than the old "CGI Summer Day Camp 2026". */
export function galleryName(g: Gallery) {
  return g.title.replace(/^CGI /, "").replace("MINI GAN IZZY", "Mini Gan Izzy").replace(/^winter/, "Winter");
}
