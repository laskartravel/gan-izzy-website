import type { StaticImageData } from "next/image";

// The big photos that slide across the top of the home page (like the Diamond Ridge site).
// Add a photo: put the original file (at least 1600 pixels wide) in public/slides/, import it
// here and add a line. The slider appears once there are at least two; until then the home page
// shows the snapshot hero. Only real Gan Izzy photos (no stock photos).
export type Slide = { image: StaticImageData; alt: string };

export const heroSlides: Slide[] = [];
