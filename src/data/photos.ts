// Real camp photos, saved in public/photos. Most come from the camp's "PLAYARAYA" Google Photos
// album (sent Nov 26, 2026, saved at 900 pixels wide); challah, reptile, climbing and crafts are
// still the small copies from the old site's Summer 2026 gallery (about 200 pixels wide).
// The descriptions say only what can be seen in each picture.

export type Photo = { src: string; alt: string; width: number; height: number };

const p = (name: string, alt: string, width: number, height: number): Photo => ({ src: `/photos/${name}.jpg`, alt, width, height });

export const photos = {
  swim1: p("swim-1", "Two boys in goggles swimming in the pool", 900, 696),
  swim2: p("swim-2", "Campers waving in the pool", 900, 674),
  swim3: p("swim-3", "Two campers in goggles resting at the edge of the pool", 900, 653),
  tripGroup1: p("trip-group-1", "Campers in camp shirts in front of a bounce house", 900, 706),
  tripGroup2: p("trip-group-2", "Two smiling campers in orange camp shirts", 900, 990),
  tripGroup3: p("trip-group-3", "A group of older girls posing by the pool", 900, 1350),
  climb: p("climb", "A camper on a climbing wall", 150, 200),
  volleyball1: p("volleyball-1", "Campers playing volleyball on the sand court", 900, 675),
  volleyball2: p("volleyball-2", "A camper serving a volleyball", 900, 600),
  reptile1: p("reptile-1", "Campers meeting a snake at a reptile presentation", 179, 200),
  reptile2: p("reptile-2", "A line of campers holding a large snake together", 200, 150),
  friends1: p("friends-1", "Two campers with pool noodles, smiling", 900, 737),
  friends2: p("friends-2", "Four girls together in the pool", 900, 678),
  friends3: p("friends-3", "Two campers in orange camp shirts", 900, 999),
  friends4: p("friends-4", "A group of older girls by the pool", 900, 1350),
  friends5: p("friends-5", "Two campers posing together by the pool", 900, 705),
  challah1: p("challah-1", "Campers braiding challah dough", 200, 154),
  challah2: p("challah-2", "A camper holding up a braided challah", 200, 196),
  waterpark1: p("waterpark-1", "A young camper floating on pool noodles", 900, 675),
  waterpark2: p("waterpark-2", "Two boys smiling at the edge of the pool", 900, 837),
  waterpark3: p("waterpark-3", "Two young campers in life jackets by the pool", 900, 675),
  poolGroup: p("pool-group", "A group of girls in the pool", 900, 756),
  crafts: p("crafts", "Campers at a table during an activity", 200, 111),
  sports: p("sports", "Campers playing on the outdoor basketball court", 900, 675),
};
