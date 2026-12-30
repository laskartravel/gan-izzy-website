// Dates, hours and prices for the current season, copied word for word from the old
// "Dates & Rates", "Transportation & Pre/After Care" and "Refer a Friend" pages.
// Summer 2027 dates, sessions and prices confirmed by Rabbi Lezell (Dec 17, 2026): the prices stay
// the same as Summer 2026. (Dec 21: no note about the July 5 closing on the site, at the camp's request.)

export const season = {
  name: "Summer 2027",
  dates: "June 21 – July 30, 2027", // with the Bonus Week (Rabbi Lezell, Dec 22)
  hours: "9:00 AM – 3:30 PM",
  registrationFee: "$60 non-refundable registration fee per camper",
  rates: [
    // Dec 22, 2026 (Rabbi Lezell): Full Summer + Bonus Week first.
    { session: "Full Summer + Bonus Week", dates: "June 21 – July 30 (6 weeks; limited space for Bonus Week)", rateA: "$2,370", rateB: "$1,860" },
    { session: "Full Summer", dates: "June 21 – July 23 (5 weeks)", rateA: "$1,975", rateB: "$1,550" },
    { session: "Session 1", dates: "June 21 – July 2 (two weeks)", rateA: "$790", rateB: "$620" },
    { session: "Session 2", dates: "July 6 – July 23 (three weeks)", rateA: "$1,185", rateB: "$930" },
    { session: "Weekly Option", dates: "Any week", rateA: "$395 / week", rateB: "$310 / week" },
    // Added Dec 21, 2026 (Rabbi Lezell). Not part of Full Summer.
    { session: "Bonus Week", dates: "July 26 – July 30 (only accepting 80 campers)", rateA: "$395", rateB: "$310" },
  ],
  bonusWeekBus: "Bonus Week (July 26 – July 30): there is limited bus transportation. Request it in the Parent Portal; the office will confirm availability.",
  rateA:
    "Rate A reflects the true cost of camp and choosing this tier helps us stretch scholarship funds, so more children can experience camp. If you are able to pay this amount, please do so — thank you!",
  rateB:
    "Rate B is subsidized and made possible through generous donors. This option makes camp accessible to more families. Please, choose this rate if you feel this is right for your family.",
  // The home page's Early Bird card shows until the end of the deadline day, Eastern time
  // (Rabbi Lezell, Dec 24): from Feb 16, 2027 it is gone.
  earlyBirdCardEnds: "2027-02-16T00:00:00-05:00",
  earlyBird:
    "Save 5% when registering for a full session by February 15. The Early Bird discount does not apply to Bonus Week. If you change your child’s session selection after February 15, the Early Bird discount will no longer apply.",
  care: [
    { name: "Pre-Care", time: "From 8:00 AM", price: "$6/day paid in advance per week, or $7/day pay as you go" },
    { name: "After-Care", time: "Until 4:30 PM", price: "$6/day paid in advance per week, or $7/day pay as you go" },
    { name: "Extended After-Care", time: "Until 5:30 PM", price: "$12/day paid in advance per week, or $14/day pay as you go" },
  ],
  transportation: [
    { name: "General Pickup", price: "$40 / week", details: "Central pickup locations" },
    { name: "Door-to-Door", price: "$70 / week before April 15, $85 / week after April 15", details: "$40 per week for each additional child. Availability based on location; door-to-door stops are limited." },
  ],
  payment: [
    "Payment is required by June 1st. Payment plans are available if needed.",
    "After April 1st: A $75 fee per child, per week will be applied for any changes to a camper’s attendance.",
    "After May 15th: We are unable to provide refunds or credits. There are no refunds or credits for absences, late arrivals, early withdrawals, or any changes to registration.",
  ],
  referral: [
    { when: "Both families registered by May 17", discount: "$50 off tuition for each family" },
    { when: "May 18 through June 1", discount: "$30 off tuition for each family" },
    { when: "After June 1", discount: "No referral discount available" },
  ],
};

// Winter Day Camp, from the old "Winter Day Camp 2026" page. Winter 2026 is over (Dec 30, 2026): the page
// shows "coming soon" and last winter's trips and prices until the next winter's details are sent.
export const winter = {
  name: "Winter Day Camp",
  dates: "Winter 2027 dates coming soon",
  lastWinter: "Winter Day Camp 2026 (December 28–30, 2026)",
  hours: "9:00 AM – 3:30 PM",
  ages: "Jewish boys and girls aged 5–12",
  tuition: "Last winter: $55/day before December 20, $60/day after December 20",
  lunch: "Available for $7/day",
  shirt: "For safety, please wear a Gan Izzy T-shirt or a blue T-shirt each day of Gan Izzy Winter Camp.",
  days: [
    { day: "Monday, December 28", place: "ClimbZone", text: "Themed climbing walls, a high ropes course, adventure slides and obstacle challenges." },
    { day: "Tuesday, December 29", place: "The Funplex", text: "Go-karts, bumper cars, indoor rides, bowling, Foam Frenzy and an arcade." },
    { day: "Wednesday, December 30", place: "FunCity Adventure Park", text: "Giant trampolines, ninja warrior courses, foam pits, a huge ball pit and trampoline dodgeball." },
  ],
};
