// The large photo at the top of each main page (camp photos; see the photo rules in photos.ts).
import type { StaticImageData } from "next/image";
import trampolineGirls from "../../public/slides/trampoline-girls.jpg";
import miniPlaygroundBoys from "../../public/slides/mini-playground-boys.jpg";
import lazyRiverBoys from "../../public/slides/lazy-river-boys.jpg";
import citGroupMainStreet from "../../public/slides/cit-group-main-street.jpg"; // sent by the camp, Dec 21
import winterBoys from "../../public/slides/winter-boys-ride-2027.jpg"; // sent by the camp, Dec 24
import campBasketballBoys from "../../public/slides/camp-basketball-boys.jpg"; // the camp's approved banner, Dec 17
import tripBoysPool from "../../public/slides/trip-boys-pool.jpg";
import poolGirls from "../../public/slides/pool-girls.jpg";
import rollerCoasterGirls from "../../public/slides/roller-coaster-girls-2027.jpg"; // sent by the camp, Dec 24
import scholarshipFoamPit from "../../public/slides/scholarship-foam-pit.jpg"; // sent by the camp, Dec 16

// position (optional): which part of the photo stays in view on a computer screen.
export const pagePhotos: Record<string, { photo: StaticImageData; alt: string; position?: string }> = {
  about: { photo: trampolineGirls, alt: "Four girls in Camp Gan Izzy shirts at a trampoline park" },
  campExperience: { photo: campBasketballBoys, alt: "Boys playing basketball under a blue summer sky, with a volleyball game farther back", position: "75% 50%" },
  mini: { photo: miniPlaygroundBoys, alt: "Four Mini Gan Izzy boys smiling over the top of the playground", position: "center 70%" },
  parents: { photo: rollerCoasterGirls, alt: "Girls in Camp Gan Izzy shirts giving a thumbs up by a roller coaster", position: "center 35%" },
  faq: { photo: tripBoysPool, alt: "Two boys in Camp Gan Izzy shirts giving a thumbs up on a trip" },
  photos: { photo: lazyRiverBoys, alt: "Boys in camp shirts floating on tubes in a lazy river" },
  work: { photo: citGroupMainStreet, alt: "Smiling girls and their counselor in Camp Gan Izzy shirts on a trip", position: "center 40%" },
  contact: { photo: poolGirls, alt: "Four girls in camp T-shirts smiling in the pool", position: "center 85%" },
  winter: { photo: winterBoys, alt: "Two boys in Gan Izzy shirts smiling by an orange amusement ride", position: "70% 40%" },
  scholarships: { photo: scholarshipFoamPit, alt: "Two young campers smiling in a foam pit", position: "center 42%" },
};
