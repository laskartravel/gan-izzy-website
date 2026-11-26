// Files (PDFs) that live with the old site. CONFIRM: copy them to this site (public/files) before
// ganizzy.info moves here, or they stop working (see docs/REMAINING.md).
const old = "https://www.ganizzy.info/media/pdf";

// "Summer Schedule 2026" page: ten schedule PDFs with no names. Labelled in the order shown there.
// CONFIRM which week/group each one is.
export const schedules2026 = [
  "1375/xmel13750359", "1376/sxjY13760531", "1376/Ygjf13769216", "1377/qfDk13777076", "1378/odyq13787298",
  "1375/wKda13753141", "1376/AldF13760533", "1376/VDCE13769535", "1377/PJfK13777020", "1378/xAqK13787615",
].map((path, i) => ({ label: `Schedule ${i + 1}`, href: `${old}/${path}.pdf` }));

export const downloads = [
  { label: "First Day of Gan Izzy 2026 photo sign (print it, write your child's name, snap a picture!)", href: `${old}/1374/BIlW13746755.pdf` },
  { label: "Health form", href: "https://ganizzyinfo.clhosting.org/media/pdf/888/IQHb8889900.pdf" },
  { label: "Six Flags overnight packing list", href: `${old}/1327/iidN13272104.pdf` },
];
