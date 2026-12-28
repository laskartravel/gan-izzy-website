import type { StaticImageData } from "next/image";
import trampolineGirls from "../../public/slides/trampoline-girls.jpg";
import rollerCoasterGirls from "../../public/slides/roller-coaster-girls-2027.jpg"; // sent by the camp, Dec 24
import lazyRiverBoys from "../../public/slides/lazy-river-boys.jpg";
import waterparkGirls from "../../public/slides/waterpark-girls-2027.jpg"; // sent by the camp, Dec 24
import playgroundBoys from "../../public/slides/playground-boys-2027.jpg"; // sent by the camp, Dec 24
import poolGirlsCampShirts from "../../public/slides/pool-girls-camp-shirts.jpg";
import campBasketballBoys from "../../public/slides/camp-basketball-boys.jpg";

// The big photos that slide across the top of the home page: groups of campers smiling at the
// camera (Rabbi Lezell, Dec 1: the four girls with arms around each other first). Follow the camp's
// photo rules (see src/data/photos.ts). Add a photo: put the file (at least 1600 pixels wide) in
// public/slides/, import it here and add a line.
// position (optional): which part of the photo stays in view when it is cropped.
export type Slide = { image: StaticImageData; alt: string; position?: string };

// Dec 16, 2026: Playa Raya photos added (the pool photo first, and a sports photo); all slides brightened.
// Dec 17, 2026: the boys basketball banner replaced the girl hitting the ball (camp's request).
// Dec 24, 2026: new roller coaster (4th; also the Parents header), water park (6th) and playground (7th) photos.
export const heroSlides: Slide[] = [
  { image: poolGirlsCampShirts, alt: "Four girls in Camp Gan Izzy shirts cheering in the pool" },
  { image: trampolineGirls, alt: "Four girls in Camp Gan Izzy shirts with their arms around each other, smiling" },
  { image: campBasketballBoys, alt: "Boys playing basketball under a blue summer sky", position: "70% 50%" },
  { image: rollerCoasterGirls, alt: "Girls in Camp Gan Izzy shirts giving a thumbs up by a roller coaster", position: "60% 20%" },
  { image: lazyRiverBoys, alt: "Boys in camp shirts floating on tubes in a lazy river" },
  { image: waterparkGirls, alt: "Girls in Camp Gan Izzy shirts smiling together at a water park", position: "72% 30%" },
  { image: playgroundBoys, alt: "Four boys smiling over the top of the playground", position: "85% 40%" },
];
