import Link from "next/link";

// A slim pale-blue strip of three things parents ask about, each linking to its details
// (Rabbi Lezell, Dec 24).
const items = [
  { text: "Kosher Lunch & Snack Included", href: "/parents/faq", icon: <LunchBag /> },
  { text: "Extended Care Available", href: "/parents#care", icon: <Clock /> },
  { text: "Busing Available", href: "/parents#transportation", icon: <Bus /> },
];

export function BenefitsStrip() {
  return (
    <ul className="flex flex-col items-start gap-3 rounded-3xl bg-sky-50 px-6 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-around sm:rounded-full">
      {items.map((i) => (
        <li key={i.text}>
          <Link href={i.href} className="flex items-center gap-3 font-display text-lg font-bold text-navy-900 hover:text-sky-700 hover:underline">
            {i.icon}
            {i.text}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function LunchBag() {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className="h-8 w-8 shrink-0">
      <path d="M7 9h18l-1 20H8Z" fill="#fff" stroke="#141443" strokeWidth="2" strokeLinejoin="round" />
      <path d="M7 9l2-5h14l2 5" fill="#d6eeff" stroke="#141443" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="16" cy="19" r="4.5" fill="#ef4444" />
      <path d="M16 14.5c0-1.5 1-2.5 2.5-2.5" stroke="#15803d" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Clock() {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className="h-8 w-8 shrink-0">
      <circle cx="16" cy="16" r="13" fill="#fff" stroke="#a8cf26" strokeWidth="3" />
      <path d="M16 9v7l5 3" stroke="#141443" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Bus() {
  return (
    <svg aria-hidden viewBox="0 0 40 28" className="h-8 w-11 shrink-0">
      <rect x="2" y="3" width="36" height="18" rx="4" fill="#facc15" stroke="#141443" strokeWidth="2" />
      <g fill="#178ee0" stroke="#141443" strokeWidth="1.5">
        <rect x="6" y="7" width="6" height="5" rx="1" />
        <rect x="14" y="7" width="6" height="5" rx="1" />
        <rect x="22" y="7" width="6" height="5" rx="1" />
        <rect x="30" y="7" width="4" height="5" rx="1" />
      </g>
      <circle cx="11" cy="22" r="3.5" fill="#141443" />
      <circle cx="29" cy="22" r="3.5" fill="#141443" />
    </svg>
  );
}
