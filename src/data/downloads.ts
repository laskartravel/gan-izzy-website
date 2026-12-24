// Files (PDFs) that still live with the old site. CONFIRM: copy them to this site (public/files) before
// ganizzy.info moves here, or they stop working (see docs/REMAINING.md).
const old = "https://www.ganizzy.info/media/pdf";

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
  { label: "First Day of Gan Izzy 2026 photo sign (print it, write your child's name, snap a picture!)", href: `${old}/1374/BIlW13746755.pdf` },
  { label: "Health form", href: "https://ganizzyinfo.clhosting.org/media/pdf/888/IQHb8889900.pdf" },
  { label: "Six Flags overnight packing list", href: `${old}/1327/iidN13272104.pdf` },
];
