import type { StaticImageData } from "next/image";
import basketballCourt from "../../public/slides/basketball-court.jpg";
import fieldGames from "../../public/slides/field-games.jpg";
import lazyRiverBoys from "../../public/slides/lazy-river-boys.jpg";
import poolGirls from "../../public/slides/pool-girls.jpg";
import ballGameBoys from "../../public/slides/ball-game-boys.jpg";
import footballDrills from "../../public/slides/football-drills.jpg";
import trampolineGirls from "../../public/slides/trampoline-girls.jpg";
import tripGirls from "../../public/slides/trip-girls.jpg";

// The big photos that slide across the top of the home page, from the camp's Google Photos albums
// (Nov 26, 2026). Follow the camp's photo rules (see src/data/photos.ts). Add a photo: put the file
// (at least 1600 pixels wide) in public/slides/, import it here and add a line.
export type Slide = { image: StaticImageData; alt: string };

export const heroSlides: Slide[] = [
  { image: ballGameBoys, alt: "Boys in Camp Gan Izzy shirts playing a ball game together" },
  { image: tripGirls, alt: "Girls in Camp Gan Izzy shirts giving a thumbs up at an amusement park" },
  { image: lazyRiverBoys, alt: "Boys in camp shirts floating on tubes in a lazy river" },
  { image: fieldGames, alt: "Boys playing ball on the big grass field" },
  { image: trampolineGirls, alt: "Four girls in Camp Gan Izzy shirts at a trampoline park" },
  { image: footballDrills, alt: "Boys in Camp Gan Izzy shirts running ball drills together" },
  { image: basketballCourt, alt: "The outdoor basketball court on a sunny day" },
  { image: poolGirls, alt: "Four girls in camp T-shirts smiling in the pool" },
];
