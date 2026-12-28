// Real camp photos, saved in public/photos, from the camp's "PLAYARAYA" and "CGI Summer 26"
// Google Photos albums (Nov 26, 2026). Camp photo rules: boys and girls are never in the same
// photo, girls are fully dressed (a T-shirt on top in the pool), and nothing messy, unsafe or a
// staff member on a phone in the background. The descriptions say only what can be seen.

export type Photo = { src: string; alt: string; width: number; height: number };

const p = (name: string, alt: string, width: number, height: number): Photo => ({ src: `/photos/${name}.jpg`, alt, width, height });

export const photos = {
  swim1: p("swim-1", "Boys in camp shirts floating on tubes in a lazy river", 900, 675),
  swim2: p("swim-2", "Campers waving in the pool", 900, 674),
  swim3: p("swim-3", "Two campers in goggles resting at the edge of the pool", 900, 653),
  tripGroup1: p("trip-group-1", "Two boys in camp shirts on an amusement park ride", 900, 675),
  tripGroup2: p("trip-group-2", "Two smiling campers in orange camp shirts", 900, 990),
  tripGroup3: p("trip-group-3", "Girls in Camp Gan Izzy shirts giving a thumbs up at an amusement park", 900, 675),
  tripGroup3Close: p("trip-group-3-close", "Girls in Camp Gan Izzy shirts giving a thumbs up at an amusement park", 675, 675),
  climb: p("climb", "Two girls in Camp Gan Izzy shirts at a trampoline park", 774, 883),
  volleyball1: p("volleyball-1", "The outdoor basketball court with trees all around", 900, 600),
  volleyball2: p("volleyball-2", "Boys playing ball on the big grass field", 900, 600),
  reptile1: p("reptile-1-close", "A boy meeting a large yellow snake at a reptile show", 675, 675),
  reptile2: p("reptile-2", "A boy touching a large snake at a reptile show", 900, 915),
  friends1: p("friends-1", "Two campers with pool noodles, smiling", 900, 737),
  friends2: p("friends-2", "Four girls together in the pool", 900, 420),
  friends3: p("friends-3", "Two campers in orange camp shirts", 900, 999),
  friends4: p("friends-4", "Four girls in Camp Gan Izzy shirts at a trampoline park", 900, 668),
  friends5: p("friends-5", "Two boys in Camp Gan Izzy shirts, arm in arm", 900, 1064),
  challah1: p("challah-1", "Two girls braiding challah dough", 900, 737),
  challah2: p("challah-2", "A girl holding up the challah she braided", 900, 883),
  waterpark1: p("waterpark-1", "A young camper floating on pool noodles", 900, 675),
  waterpark2: p("waterpark-2", "Two boys in camp shirts on an amusement park ride", 900, 675),
  waterpark3: p("waterpark-3", "Three boys in Camp Gan Izzy shirts at a water park", 900, 1028),
  poolGroup: p("pool-group", "A group of girls in the pool", 900, 469),
  crafts: p("crafts", "Girls drawing and coloring together at a craft table", 900, 736),
  sports: p("sports", "Boys playing ball on the big grass field", 900, 600),
  miniBoysHug: p("mini-boys-hug", "Two Mini Gan Izzy boys hugging on the playground", 900, 1200),
  miniSlide: p("mini-slide", "A Mini Gan Izzy girl going down the slide", 900, 1200),
  miniPizza: p("mini-pizza", "A Mini Gan Izzy boy holding up the pizza he made", 900, 1200),
  miniBaking: p("mini-baking-v2", "A Mini Gan Izzy girl stirring batter", 770, 970),
  miniPlayground: p("mini-playground", "A smiling Mini Gan Izzy girl on the playground", 900, 1200),
  miniPizzaGirl: p("mini-pizza-girl", "A Mini Gan Izzy girl with the pizza she made", 900, 1200),
  miniCake: p("mini-cake", "A Mini Gan Izzy boy in a paper crown with a cake", 900, 1200),
  ballGame: p("ball-game", "Boys in Camp Gan Izzy shirts playing a ball game together", 900, 675),
  footballDrills: p("football-drills", "Boys in Camp Gan Izzy shirts running ball drills together", 900, 813),
  waterparkBoys: p("waterpark-boys", "Three boys in Camp Gan Izzy shirts smiling at a water park", 900, 675),
  challahGroup: p("challah-group-v2", "A group of girls smiling while they braid challah", 727, 545),
  fieldGames: p("field-games", "Boys playing football on the big grass field", 900, 600),
  fieldCatch: p("field-catch", "Boys leaping to catch a football on the big grass field", 900, 675),
  // Sent by the camp by email, Dec 16, 2026.
  soccerCourt: p("soccer-court-v2", "Boys playing soccer together on the outdoor court", 1200, 900),
  poolSunny: p("pool-sunny-camp-shirts", "Two campers in Camp Gan Izzy shirts smiling by the pool", 1200, 942),
  playplaceGirls: p("playplace-girls", "Two girls in Camp Gan Izzy shirts smiling on a ride at an indoor play park", 1200, 900),
  shavingCreamBoys: p("shaving-cream-boys", "Two boys covered in shaving cream, hugging and laughing on the grass", 852, 1080),
  waterparkThumbsBoys: p("waterpark-thumbs-boys", "Three boys in camp shirts giving a thumbs up at a water park", 803, 1080),
  lifeVests: p("lifevests", "Young campers in life vests with their counselors at a water park", 1400, 1191),
  zoomedSoccer: p("zoomed-soccer", "Boys running after a soccer ball on the grass", 900, 932),
  miniScooterGirl: p("mini-scooter-girl", "A smiling Mini Gan Izzy girl riding a scooter toy", 900, 1139),
  miniBallBoy: p("mini-ball-boy-v2", "A smiling Mini Gan Izzy boy holding a big yellow ball", 729, 972),
  // Sent by the camp by email, Dec 16, 2026 (Rechama's checklist).
  swimBoys: p("swim-boys", "Two young campers smiling by the pool, one in a life vest", 900, 1142),
  overnightCamping: p("overnight-camping-close", "Three girls in Camp Gan Izzy shirts by their tent at the campsite", 710, 717),
  miniTurtle: p("mini-turtle", "A Mini Gan Izzy boy gently petting a turtle", 750, 1000),
  transitionalPoolBoy: p("transitional-pool-boy", "A smiling young camper in a life vest swimming with pool noodles", 1200, 900),
  seniorThreeGirls: p("senior-three-girls", "Three smiling campers in blue Camp Gan Izzy shirts, arms around each other", 1200, 900),
  citWaterparkGroup: p("cit-waterpark-group", "Smiling girls in Camp Gan Izzy shirts with their counselors at a water park", 1200, 872),
  citPoolBeachBall: p("cit-pool-beach-ball", "A smiling counselor tossing a beach ball to campers in the pool", 1200, 1002),
  pioneerFourGirls: p("pioneer-four-girls-camp-shirts", "Four smiling campers in Camp Gan Izzy shirts by the pool, making peace signs", 1200, 800),
  miniPuppet: p("mini-puppet", "A Mini Gan Izzy girl showing the sock puppet she made", 900, 1200),
};
