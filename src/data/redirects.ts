import { site } from "../site.config";
import galleries from "./galleries.json";

// Old www.ganizzy.info addresses → pages on the new site, so old links, bookmarks and Google
// results keep working. The old site (ChabadOne) gave each page a number; each number can be
// reached three ways: /templates/<kind>/aid/<number>/..., /<number> and /article.asp?AID=<number>.
// The full table with page names is in docs/URL-MAP.md.

const pages: Record<string, string> = {
  // About Our Camp
  "330553": "/about",
  "330554": "/about",
  "330557": "/about#mission",
  "330556": "/about#staff",
  "330555": "/about#facility",
  "330573": "/about#families",
  // Camp experience
  "3915220": "/camp-experience",
  "330567": "/camp-experience#divisions",
  "330569": "/camp-experience#activities",
  "330571": "/camp-experience#jewish-life",
  "6937272": "/camp-experience#schedules",
  "7401834": "/camp-experience#schedules",
  "1092711": "/camp-experience/mini-gan-izzy",
  // Parents
  "330561": "/parents",
  "3915248": "/parents#dates-rates",
  "330574": "/parents#transportation",
  "330575": "/parents#communication",
  "3915238": "/parents#payments",
  "627860": "/parents#downloads",
  "5946621": "/parents#downloads",
  "4436354": "/parents",
  "6967752": "/parents",
  "5670914": "/parents#scholarships",
  "4160767": "/parents#scholarships",
  "5400879": "/parents#tax-id",
  "7604306": "/parents#refer",
  "330589": "/parents#register",
  "6209458": "/parents#register",
  "5735347": "/parents#register",
  "7246818": "/parents#register",
  "7334627": "/parents#register",
  "330570": "/parents/faq",
  "330565": "/parents/faq",
  // Winter / year round
  "330594": "/winter-camp",
  "447733": "/winter-camp",
  "6710733": "/winter-camp",
  // Work at camp
  "4214439": "/work-at-camp",
  "4603541": "/work-at-camp#cit",
  "5762252": "/work-at-camp#cit",
  "4690397": "/work-at-camp#cit",
  // Photos and videos
  "330600": "/photos",
  "3588331": "/photos#videos",
  "4183120": "/photos#videos",
  // Contact and policies
  "330582": "/contact",
  "3915126": "/contact",
  "3915146": "/contact#tour",
  "4026210": "/privacy",
  "2937651": "/privacy",
};

// Each old photo gallery number → its gallery page here.
for (const g of galleries) {
  const id = g.oldUrl.match(/\/aid\/(\d+)\//)![1];
  pages[id] = `/photos/${g.slug}`;
}

type Redirect = { source: string; destination: string; permanent: boolean; has?: { type: "query"; key: string; value: string }[] };

const rules: Redirect[] = [];
for (const [id, to] of Object.entries(pages)) {
  rules.push({ source: `/templates/:kind/aid/${id}/:rest*`, destination: to, permanent: true });
  rules.push({ source: `/${id}`, destination: to, permanent: true });
  rules.push({ source: "/article.asp", has: [{ type: "query", key: "AID", value: id }], destination: to, permanent: true });
}

// Short addresses the old site printed on flyers, and its built-in pages.
const shortcuts: Record<string, string> = {
  "/default.asp": "/",
  "/mini": "/camp-experience/mini-gan-izzy",
  "/winter": "/winter-camp",
  "/scholarship": "/parents#scholarships",
  "/familyfun": "/parents",
  "/tools/feedback.asp": "/contact",
  "/tools/feedback.htm": "/contact",
};
for (const [from, to] of Object.entries(shortcuts)) rules.push({ source: from, destination: to, permanent: true });

// The old flyers say www.ganizzy.info/register: send people straight to registration in the portal.
// Not permanent, so the portal's address can change later.
rules.push({ source: "/register", destination: site.links.register, permanent: false });

export const redirects = rules;
export const oldPageNumbers = pages;
