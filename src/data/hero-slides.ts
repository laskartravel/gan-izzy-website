import type { StaticImageData } from "next/image";
import poolBeachBalls from "../../public/slides/pool-beach-balls.jpg";
import poolAndGrounds from "../../public/slides/pool-and-grounds.jpg";
import poolFriends from "../../public/slides/pool-friends.jpg";
import basketballCourt from "../../public/slides/basketball-court.jpg";
import bounceHouse from "../../public/slides/bounce-house.jpg";
import poolGirls from "../../public/slides/pool-girls.jpg";
import volleyballSand from "../../public/slides/volleyball-sand.jpg";
import fieldGames from "../../public/slides/field-games.jpg";

// The big photos that slide across the top of the home page (like the Diamond Ridge site), from the
// camp's "PLAYARAYA" Google Photos album (Nov 26, 2026). Add a photo: put the file (at least 1600
// pixels wide) in public/slides/, import it here and add a line. The slider shows once there are at
// least two. Only real camp photos (no stock photos).
export type Slide = { image: StaticImageData; alt: string };

export const heroSlides: Slide[] = [
  { image: poolBeachBalls, alt: "Campers playing with beach balls in the outdoor pool" },
  { image: poolAndGrounds, alt: "The outdoor pool with the lawn and trees around it" },
  { image: basketballCourt, alt: "The outdoor basketball court on a sunny day" },
  { image: poolFriends, alt: "Campers in camp shirts swimming together" },
  { image: bounceHouse, alt: "Campers in front of a big inflatable bounce house" },
  { image: volleyballSand, alt: "Campers playing volleyball on the sand court" },
  { image: poolGirls, alt: "A group of girls smiling in the pool" },
  { image: fieldGames, alt: "Campers running and playing games on the big field" },
];
