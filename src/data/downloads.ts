// Files (PDFs) that still live with the old site. CONFIRM: copy them to this site (public/files) before
// ganizzy.info moves here, or they stop working (see docs/REMAINING.md).
const old = "https://www.ganizzy.info/media/pdf";

// Last summer's (2026) schedules: copied from the old site's "Summer Schedule 2026" page into
// public/files/schedules (Dec 10, 2026). Each button opens a picture of that week's schedule, made
// from its PDF, because phones often download a PDF instead of opening it (Dec 16, 2026).
const weeks = [1, 2, 3, 4, 5];
export const mainSchedules = weeks.map((n) => ({ label: `Week ${n}`, href: `/files/schedules/main-camp-week-${n}.jpg` }));
export const miniSchedules = weeks.map((n) => ({ label: `Week ${n}`, href: `/files/schedules/mini-gan-izzy-week-${n}.jpg` }));

// Hidden for now at the camp's request (Nov 27, 2026); set to true to show them on the Parents page again.
export const showDownloads = false;

export const downloads = [
  { label: "First Day of Gan Izzy 2026 photo sign (print it, write your child's name, snap a picture!)", href: `${old}/1374/BIlW13746755.pdf` },
  { label: "Health form", href: "https://ganizzyinfo.clhosting.org/media/pdf/888/IQHb8889900.pdf" },
  { label: "Six Flags overnight packing list", href: `${old}/1327/iidN13272104.pdf` },
];
