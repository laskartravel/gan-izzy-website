import type { StaticImageData } from "next/image";
import trampolineGirls from "../../public/slides/trampoline-girls.jpg";
import parentsSummerSky from "../../public/slides/parents-summer-sky.jpg";
import lazyRiverBoys from "../../public/slides/lazy-river-boys.jpg";
import tripGirls2 from "../../public/slides/trip-girls-2.jpg";
import miniPlaygroundBoys from "../../public/slides/mini-playground-boys.jpg";
import poolGirlsPlayaRaya from "../../public/slides/pool-girls-playaraya.jpg";
import sportsVolleyball from "../../public/slides/sports-volleyball.jpg";

// The big photos that slide across the top of the home page: groups of campers smiling at the
// camera (Rabbi Lezell, Dec 1: the four girls with arms around each other first). Follow the camp's
// photo rules (see src/data/photos.ts). Add a photo: put the file (at least 1600 pixels wide) in
// public/slides/, import it here and add a line.
export type Slide = { image: StaticImageData; alt: string };

// Dec 16, 2026: Playa Raya photos added (the pool photo first, and a sports photo); all slides brightened.
// The amusement park slide uses the same photo as the Parents header (camp's request, Dec 16).
export const heroSlides: Slide[] = [
  { image: poolGirlsPlayaRaya, alt: "Four girls in Playa Raya shirts cheering in the pool" },
  { image: trampolineGirls, alt: "Four girls in Camp Gan Izzy shirts with their arms around each other, smiling" },
  { image: sportsVolleyball, alt: "A camper hitting a volleyball high into a blue summer sky" },
  { image: parentsSummerSky, alt: "Girls in Camp Gan Izzy shirts giving a thumbs up at an amusement park" },
  { image: lazyRiverBoys, alt: "Boys in camp shirts floating on tubes in a lazy river" },
  { image: tripGirls2, alt: "A group of girls in Camp Gan Izzy shirts smiling together on a trip" },
  { image: miniPlaygroundBoys, alt: "Four boys smiling over the top of the playground" },
];
