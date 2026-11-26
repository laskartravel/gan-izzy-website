import type { StaticImageData } from "next/image";
import basketballCourt from "../../public/slides/basketball-court.jpg";
import bounceHouse from "../../public/slides/bounce-house.jpg";
import fieldGames from "../../public/slides/field-games.jpg";
import lazyRiverBoys from "../../public/slides/lazy-river-boys.jpg";
import poolGirls from "../../public/slides/pool-girls.jpg";
import rideBoys from "../../public/slides/ride-boys.jpg";
import trampolineGirls from "../../public/slides/trampoline-girls.jpg";
import tripGirls from "../../public/slides/trip-girls.jpg";

// The big photos that slide across the top of the home page, from the camp's Google Photos albums
// (Nov 26, 2026). Follow the camp's photo rules (see src/data/photos.ts). Add a photo: put the file
// (at least 1600 pixels wide) in public/slides/, import it here and add a line.
export type Slide = { image: StaticImageData; alt: string };

export const heroSlides: Slide[] = [
  { image: basketballCourt, alt: "The outdoor basketball court on a sunny day" },
  { image: tripGirls, alt: "Girls in Camp Gan Izzy shirts giving a thumbs up at an amusement park" },
  { image: lazyRiverBoys, alt: "Boys in camp shirts floating on tubes in a lazy river" },
  { image: bounceHouse, alt: "Girls in camp shirts in front of a big inflatable bounce house" },
  { image: fieldGames, alt: "Boys playing ball on the big grass field" },
  { image: trampolineGirls, alt: "Four girls in Camp Gan Izzy shirts at a trampoline park" },
  { image: rideBoys, alt: "Two boys in camp shirts on an amusement park ride" },
  { image: poolGirls, alt: "Four girls in camp T-shirts smiling in the pool" },
];
