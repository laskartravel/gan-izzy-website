// Every fact the website shows about the camp lives here, in one place, so it is updated once.
// Each value was copied from the old www.ganizzy.info (captured Nov 26, 2026); the page it came
// from is noted. Anything marked CONFIRM still needs the camp's OK (see docs/UNVERIFIED.md).

const portal = process.env.NEXT_PUBLIC_PORTAL_URL ?? "https://gan-izzy-portal.vercel.app";

export const site = {
  name: "Gan Izzy Day Camp",
  longName: "Gan Izzy Day Camp of Bucks County",
  tagline: "A day camp for Jewish children, celebrating our traditions.", // About Our Camp
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ganizzy.info",

  // Footer, About Our Camp, Communication pages.
  address: { street: "25 N. State Street", city: "Newtown", state: "PA", zip: "18940" },
  building: "Lubavitch Glazier Jewish Center", // Camp Facility
  phone: "215-497-9925",
  phoneExt: "2", // CONFIRM: the old footer says "ext:13", every other page says ext. 2
  fax: "215-497-9929",
  emergencyCell: "215-667-1041",
  email: "rl@jewishcenter.info",
  // Where the Contact and Schedule a Tour forms are emailed (Rabbi Lezell, Dec 21, 2026).
  formsTo: "rabbilezell@gmail.com",
  director: "Mendy Lezell",
  taxId: "22-3837750", // Tax ID Number page
  affiliate: { name: "Lubavitch of Bucks County", url: "http://jewishcenter.com" }, // footer logo link

  links: {
    // The registration and payments portal (a separate project). Verified: these pages exist.
    register: `${portal}/signup`,
    parentLogin: `${portal}/login`,
    // CITs register in the portal: the parent registers their daughter and chooses CIT (Dec 21, 2026).
    citRegistration: `${portal}/signup`,
    // The scholarship donation page, in the portal because it takes cards through Square (Dec 22, 2026).
    scholarshipDonation: `${portal}/donate`,
    staffLogin: `${portal}/login`,
    // CONFIRM: these still live on the old ChabadOne site. If ganizzy.info moves to this website,
    // they stop working, so they need a new home first (see docs/REMAINING.md).
    staffApplication: "https://www.ganizzy.info/templates/articlecco_cdo/aid/4214439/jewish/Staff-Member-Application.htm",
    winterRegistration: "https://www.ganizzy.info/templates/articlecco_cdo/aid/6710733/jewish/Winter-Day-Camp-Registration-2026.htm",
    hebrewSchool: "http://funhebrewschool.com",
  },

  // The countdown on the home page (summer camp only, Dec 10, 2026). It disappears once camp has
  // started; with no date yet (null) it shows "Dates coming soon". First day of Summer 2027: June 21 (Dec 17, 2026).
  summerCountdown: { label: "Summer Day Camp 2027 begins", startsAt: "2027-06-21T09:00:00-04:00" as string | null },

  // Videos hosted with the old site (large files; they only load when someone presses play).
  videos: [
    { title: "Gan Izzy promo video", src: "https://www1.clhosting.org/media/av/1068/mXmh10688053.mp4" },
    { title: "Summer camp slideshow", src: "https://www1.clhosting.org/media/av/1000/xajg10006189.mp4" },
  ],
};

export const phoneDisplay = `${site.phone} ext. ${site.phoneExt}`;
export const phoneHref = `tel:+1${site.phone.replaceAll("-", "")},${site.phoneExt}`;
export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
