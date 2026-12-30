import { site } from "../site.config";

// The PDFs were copied from the old site into public/files (Dec 30, 2026), so they keep working once
// ganizzy.info moves here. The health form lives in the portal, which links to it in Part 2.

// Last summer's (2026) schedules: copied from the old site's "Summer Schedule 2026" page into
// public/files/schedules (Dec 10, 2026). Each button opens a picture of that week's schedule, made
// from its PDF, because phones often download a PDF instead of opening it (Dec 16, 2026).
// Each button opens the week's page, with the picture and a Print button (Rabbi Lezell, Dec 23).
const weeks = [1, 2, 3, 4, 5];
export const scheduleCamps = [
  { slug: "main-camp", title: "Main Camp" },
  { slug: "mini-gan-izzy", title: "Mini Gan Izzy (Ages 3–4)" },
] as const;
const schedulesOf = (slug: string) => weeks.map((n) => ({ week: n, label: `Week ${n}`, href: `/schedules/${slug}/week-${n}`, image: `/files/schedules/${slug}-week-${n}.jpg` }));
export const mainSchedules = schedulesOf("main-camp");
export const miniSchedules = schedulesOf("mini-gan-izzy");

// Hidden for now at the camp's request (Nov 27, 2026); set to true to show them on the Parents page again.
export const showDownloads = false;

export const downloads = [
  { label: "First Day of Gan Izzy 2026 photo sign (print it, write your child's name, snap a picture!)", href: "/files/first-day-photo-sign-2026.pdf" },
  { label: "Health form", href: site.links.healthForm },
  { label: "Six Flags overnight packing list", href: "/files/six-flags-overnight-2026.pdf" },
];
