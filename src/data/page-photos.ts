// The large photo at the top of each main page (camp photos; see the photo rules in photos.ts).
import type { StaticImageData } from "next/image";
import trampolineGirls from "../../public/slides/trampoline-girls.jpg";
import miniPlaygroundBoys from "../../public/slides/mini-playground-boys.jpg";
import lazyRiverBoys from "../../public/slides/lazy-river-boys.jpg";
import fieldGames from "../../public/slides/field-games.jpg";
import tripBoys from "../../public/slides/trip-boys.jpg";
import campBasketball from "../../public/slides/camp-basketball.jpg"; // sent by the camp, Dec 16; Dec 17: more sky above the ball, and widened on the right with the photo's own trees and sky (no blur)
import tripBoysPool from "../../public/slides/trip-boys-pool.jpg";
import poolGirls from "../../public/slides/pool-girls.jpg";
import parentsSummerSky from "../../public/slides/parents-summer-sky.jpg"; // sent by the camp, Dec 16
import scholarshipFoamPit from "../../public/slides/scholarship-foam-pit.jpg"; // sent by the camp, Dec 16

// position (optional): which part of the photo stays in view on a computer screen.
export const pagePhotos: Record<string, { photo: StaticImageData; alt: string; position?: string }> = {
  about: { photo: trampolineGirls, alt: "Four girls in Camp Gan Izzy shirts at a trampoline park" },
  campExperience: { photo: campBasketball, alt: "A camper hitting a ball high into a blue summer sky, with campers playing volleyball behind her", position: "6% 40%" },
  mini: { photo: miniPlaygroundBoys, alt: "Four Mini Gan Izzy boys smiling over the top of the playground", position: "center 70%" },
  parents: { photo: parentsSummerSky, alt: "Girls in Camp Gan Izzy shirts giving a thumbs up at an amusement park", position: "center 25%" },
  faq: { photo: tripBoysPool, alt: "Two boys in Camp Gan Izzy shirts giving a thumbs up on a trip" },
  photos: { photo: lazyRiverBoys, alt: "Boys in camp shirts floating on tubes in a lazy river" },
  work: { photo: fieldGames, alt: "Boys playing ball on the big grass field" },
  contact: { photo: poolGirls, alt: "Four girls in camp T-shirts smiling in the pool", position: "center 85%" },
  winter: { photo: tripBoys, alt: "Two boys in Camp Gan Izzy shirts at an amusement park" },
  scholarships: { photo: scholarshipFoamPit, alt: "Two young campers smiling in a foam pit", position: "center 42%" },
};
