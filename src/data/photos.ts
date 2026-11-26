// Real Gan Izzy photos (Summer 2026 gallery on the old site), saved in public/photos.
// The descriptions say only what can be seen in each picture.
// NOTE: the old site only exposes small copies (about 200 pixels wide), so the design shows
// them as small "snapshot" cards. Larger originals from the camp would let them be shown bigger.

export type Photo = { src: string; alt: string; width: number; height: number };

const p = (name: string, alt: string, width: number, height: number): Photo => ({ src: `/photos/${name}.jpg`, alt, width, height });

export const photos = {
  swim1: p("swim-1", "A camper swimming in the indoor pool", 163, 200),
  swim2: p("swim-2", "Campers smiling in the indoor pool", 200, 167),
  swim3: p("swim-3", "Campers with goggles at the side of the pool", 200, 149),
  tripGroup1: p("trip-group-1", "A group of campers in Camp Gan Izzy shirts at a trampoline park", 200, 174),
  tripGroup2: p("trip-group-2", "Girls in Camp Gan Izzy shirts sitting together at a trampoline park", 200, 191),
  tripGroup3: p("trip-group-3", "Campers posing together at a trampoline park", 200, 149),
  climb: p("climb", "A camper on a climbing wall", 150, 200),
  volleyball1: p("volleyball-1", "Campers playing volleyball outside", 198, 200),
  volleyball2: p("volleyball-2", "Campers playing volleyball on a sand court", 200, 182),
  reptile1: p("reptile-1", "Campers meeting a snake at a reptile presentation", 179, 200),
  reptile2: p("reptile-2", "A line of campers holding a large snake together", 200, 150),
  friends1: p("friends-1", "Two campers in Camp Gan Izzy shirts", 150, 200),
  friends2: p("friends-2", "A group of smiling campers in Camp Gan Izzy shirts", 200, 150),
  friends3: p("friends-3", "Campers in Camp Gan Izzy shirts on a trip", 200, 150),
  friends4: p("friends-4", "Campers posing together in camp shirts", 150, 200),
  friends5: p("friends-5", "Three boys in Camp Gan Izzy shirts", 200, 150),
  challah1: p("challah-1", "Campers braiding challah dough", 200, 154),
  challah2: p("challah-2", "A camper holding up a braided challah", 200, 196),
  waterpark1: p("waterpark-1", "Campers on tubes at a water park", 200, 159),
  waterpark2: p("waterpark-2", "A group of campers in camp shirts at a water park", 200, 164),
  waterpark3: p("waterpark-3", "Campers and a counselor by a pool at a water park", 200, 190),
  poolGroup: p("pool-group", "A group of campers together in a pool", 200, 135),
  crafts: p("crafts", "Campers at a table during an activity", 200, 111),
  sports: p("sports", "Campers in camp shirts on the gym floor", 187, 200),
};
