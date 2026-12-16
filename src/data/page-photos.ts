// The large photo at the top of each main page (camp photos; see the photo rules in photos.ts).
import type { StaticImageData } from "next/image";
import trampolineGirls from "../../public/slides/trampoline-girls.jpg";
import miniPlaygroundBoys from "../../public/slides/mini-playground-boys.jpg";
import tripGirls from "../../public/slides/trip-girls.jpg";
import lazyRiverBoys from "../../public/slides/lazy-river-boys.jpg";
import fieldGames from "../../public/slides/field-games.jpg";
import tripBoys from "../../public/slides/trip-boys.jpg";
import challahGirls from "../../public/slides/challah-girls.jpg";
import fieldCatch from "../../public/slides/field-catch.jpg";
import tripBoysPool from "../../public/slides/trip-boys-pool.jpg";
import poolGirls from "../../public/slides/pool-girls.jpg";

// position (optional): which part of the photo stays in view on a computer screen.
export const pagePhotos: Record<string, { photo: StaticImageData; alt: string; position?: string }> = {
  about: { photo: trampolineGirls, alt: "Four girls in Camp Gan Izzy shirts at a trampoline park" },
  campExperience: { photo: fieldCatch, alt: "Boys leaping to catch a football on the camp's grass field" },
  mini: { photo: miniPlaygroundBoys, alt: "Four Mini Gan Izzy boys smiling over the top of the playground", position: "center 70%" },
  parents: { photo: tripGirls, alt: "Girls in Camp Gan Izzy shirts giving a thumbs up at an amusement park" },
  faq: { photo: tripBoysPool, alt: "Two boys in Camp Gan Izzy shirts giving a thumbs up on a trip" },
  photos: { photo: lazyRiverBoys, alt: "Boys in camp shirts floating on tubes in a lazy river" },
  work: { photo: fieldGames, alt: "Boys playing ball on the big grass field" },
  contact: { photo: poolGirls, alt: "Four girls in camp T-shirts smiling in the pool", position: "center 85%" },
  winter: { photo: tripBoys, alt: "Two boys in Camp Gan Izzy shirts at an amusement park" },
  scholarships: { photo: challahGirls, alt: "Girls braiding challah together" },
};
