import Image from "next/image";
import Link from "next/link";

// A rounded light-blue strip of three things parents ask about, each linking to its details,
// with the camp's own icons (Rabbi Lezell, Dec 24).
const items = [
  { text: "Kosher Lunch & Snack Included", href: "/parents/faq", icon: "/home/lunch.png", width: 64, height: 64 },
  { text: "Extended Care Available", href: "/parents#care", icon: "/home/clock.png", width: 60, height: 60 },
  { text: "Busing Available", href: "/parents#transportation", icon: "/home/bus.png", width: 94, height: 54 },
];

export function BenefitsStrip() {
  return (
    <ul className="flex flex-col items-start gap-3 rounded-[2rem] bg-sky-100/70 px-6 py-3 sm:items-center lg:min-h-[76px] lg:flex-row lg:justify-around lg:rounded-full">
      {items.map((i) => (
        <li key={i.text}>
          <Link href={i.href} className="flex items-center gap-[14px] font-display text-xl font-extrabold text-navy-900 hover:underline lg:text-[26px]">
            <Image src={i.icon} alt="" width={i.width} height={i.height} className="shrink-0" />
            {i.text}
          </Link>
        </li>
      ))}
    </ul>
  );
}
