// Camp descriptions, copied from the old www.ganizzy.info pages named above each list
// (lightly shortened in places; no new facts were added).

// "Our Divisions". group (the ages) and more (a link to a full page) are optional.
export const divisions: { name: string; group?: string; text: string; more?: { href: string; label: string } }[] = [
  { name: "Mini Gan Izzy", group: "Ages 3–4 (must be potty trained)", text: "Created especially for our youngest campers. A gentle introduction to camp life with play-based learning, music and movement, circle time, crafts, outdoor play, and supervised water fun — all in a nurturing and loving environment.", more: { href: "/camp-experience/mini-gan-izzy", label: "More about Mini Gan Izzy" } },
  { name: "Transitional Division", group: "Entering Kindergarten (5 years old)", text: "A gentle bridge from preschool to full camp life. Campers explore sports, crafts, swim, and age-appropriate trips while building independence and confidence with extra counselor support." },
  { name: "Junior Division", group: "Grades 1–2", text: "A well-rounded, high-energy program with sports, creative workshops, swimming, games, and age-appropriate trips twice a week. Structured fun led by experienced instructors." },
  { name: "Senior Division", group: "Grades 3–7", text: "Exciting bigger trips, expanded activities, leadership challenges, and special overnights for older campers in the division." },
  { name: "Pioneer Division", group: "Girls (Age 13)", text: "Leadership-focused program featuring team-building, swimming, trips, overnights, and special projects that strengthen friendships and responsibility." },
  // No age shown, at the camp's request (Dec 21, 2026).
  { name: "CIT (Counselor-in-Training)", text: "Build leadership skills, support counselors, and help younger campers make the most of their summer.", more: { href: "/work-at-camp#cit", label: "More about CITs" } },
];

// "Activities & Adventures"
export const activities = [
  { title: "Play Ball!", text: "Sportsmanship, confidence, and the ability to enjoy all sports, including baseball, basketball, football, kick ball, creative movement and more." },
  { title: "Swimming!", text: "A wonderful swim program, in a full-size swimming pool. All aquatic activities are under careful supervision of experienced and certified Red Cross lifeguards. Safety is our primary concern." },
  { title: "CGI on the Go!", text: "Gan Izzy has two “trip days” a week. Trips vary by age groups." },
  { title: "Shake and Bake!", text: "Campers learn to prepare cookies, babka, cakes, Challah, and other delicious treats… and of course, they will bring home copies of the recipes for the entire family to enjoy!" },
  { title: "Exciting Workshops!", text: "Cool Science, Balloon Art, Circus Fun, Duct Tape, Carnivals, Reptile Presentation, amazing shows and more!" },
  { title: "Lights, Camera, Action!", text: "Comedy skits, talent shows, and auction days are just a few programs which challenge the children to develop their innate talents." },
  { title: "Skills and Thrills!", text: "Innovative arts and crafts counselors teach the children to be creative and imaginative." },
  { title: "Overnight Camping!", text: "Older campers join a fun overnight at a campsite, with a bonfire, sleeping in tents under the stars, boating and more." },
  { title: "Jewish Pride Alive and Well!", text: "Exciting activities, stories, games, contests and Friday Shabbat parties are all part of the unique Camp Gan Izzy experience." },
];

// "Activities & Adventures": the trip list, as written.
export const trips = [
  "Six Flags Great Adventure", "Dorney Park", "Bounce U", "The Franklin Institute", "Altitude", "Urban Air", "The Funplex & The Splashplex",
  "Laser Tag", "Bowling", "Big Kahuna's", "Crayola Factory", "Diggerland", "Doyle Farm", "Roller Skating",
  "Amusement Parks", "Museums",
];

// "Parent Testimonials" (signed with initials on the old site).
export const testimonials = [
  { quote: "It was precious how welcoming and caring the counselors and Rabbi Lezell were. Sarah loved every minute of it and we are definitely coming back next year. Thank you for the GREAT summer!!!", by: "YG" },
  { quote: "Gan Izzy is the third camp they have been to and I am perpetually amazed by the ability of you and your staff to treat every child as if he/she is the only one there.", by: "IH" },
  { quote: "Whenever we asked Maddy how her day was her response repeatedly was “awesome”. She loved all of the variety of activities and workshops. And of course the cool trips twice a week.", by: "LW" },
  { quote: "Both of our children loved Camp! Each day was filled with exciting, varied, fun-filled activities. The counselors provided a warm, loving environment with tremendous spirit!", by: "EC" },
  { quote: "My kids had an amazing time at camp this summer. They love it and can't wait to go back next summer!!! Your staff, and campers are so nice and respectful to each other.", by: "PW" },
  { quote: "Our son Jacob really enjoyed the trips, the singing, activities and friends he made last summer. We were very impressed with the staff and activities.", by: "HH" },
];

// "Frequently Asked Questions" and "Lunch Program".
export const faqs = [
  { q: "Is lunch provided?", a: "Gan Izzy provides a daily kosher lunch for all campers. Lunch is included in tuition at no additional cost. Campers also receive daily snacks, and a water fountain is available throughout the day. If you prefer to send lunch from home, please make sure it is a parve, kosher lunch, clearly labeled with your child’s name." },
  { q: "Must campers wear a camp T-shirt every day?", a: "All campers wear a Camp Gan Izzy T-shirt each trip day, so we are instantly recognizable to each other on field trips. Each camper should have at least two T-shirts before camp begins. Camp shirts and swim shirts are available for purchase before the start of camp." },
  { q: "What does my camper need to bring each day?", a: "Campers only need a bathing suit and towel every swimming day, regardless of the weather. We supply all sports and safety equipment. Please apply sunscreen at home. Mini Gan Izzy campers, please bring a change of clothing in a ziplock bag." },
  { q: "How does the transportation system work?", a: "Camp Gan Izzy provides transportation to and from home for an additional fee, from most locations. We use school buses for all transportation and all trips, and campers must remain seated at all times. Please contact the camp office for details." },
  { q: "How religious is Camp Gan Izzy?", a: "Camp Gan Izzy is a totally non-judgemental environment made up of campers from all Jewish backgrounds. An individual's level of observance is not stressed. All children enjoy a shared Jewish spirit through songs and projects." },
  { q: "How do I arrange to pick up my camper during the camp day?", a: "Please notify our office. Once we know your arrival time, we can have your camper ready for you. No camper will be released to ANYONE without written permission." },
  { q: "What if my child does not want to participate in an activity?", a: "No camper will be forced to participate in any activity. However, we do urge campers to try all activities and take advantage of the complete program." },
  { q: "Can my camper bring expensive items to camp?", a: "We do not permit cell phones, jewelry, expensive toys, etc. at camp, and Gan Izzy is not responsible for lost expensive items. Camp supplies everything campers may need." },
  { q: "How does my camper find a lost item?", a: "Please mark all belongings with your camper's name. Lost & Found items are placed each day in the lost and found box at the entrance of the building. Contact us by email or phone about specific items." },
  { q: "How can I speak with my child's counselor or the Camp Director?", a: "A call or email to the camp office will answer most questions. Since staff are always supervising, messages are taken at the office and returned as soon as possible. The camp director is available at the Camp Office during the day, and on his cell in case of an emergency." },
  { q: "Are we obligated to give a tip or gift to our child's counselor?", a: "Tips or gifts are appreciated. If you wish to, a general guideline is $10–$15 for a junior counselor and $25–$30 for a counselor." },
  { q: "How can I become more involved with Camp Gan Izzy?", a: "The camp encourages the involvement of “bunk mothers” (just like a class mother). If you are interested please let the camp director know." },
];

// "Communication"
export const whenToCall = [
  "Your child will not be coming to camp for the day.",
  "The bus is delayed and your child is not being picked up or dropped off on time.",
  "Your child will be picked up by someone other than you or your scheduled designee at the central location.",
  "Your child needs to be dropped off at an unscheduled private location. Please contact the Transportation Coordinator at the camp office no later than 1:00 p.m. on the day before the change.",
];
