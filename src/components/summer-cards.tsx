import Link from "next/link";

// Three bright cards under the countdown (Rabbi Lezell, Dec 24). Each one opens Dates & Rates.
// The exact discount stays on the Parents page. The Early Bird card is left out once its
// deadline has passed; the other cards then sit centered.

type Card = { key: string; top: string; title: string; line: string; tag: string; colors: string; titleColors: string; art: React.ReactNode };

const cards: Card[] = [
  { key: "summer", top: "", title: "Summer 2027", line: "June 21 – July 30", tag: "Save the Date!", colors: "bg-sky-500 text-white", titleColors: "bg-white text-navy-900", art: <SunArt /> },
  { key: "early-bird", top: "Register & Save!", title: "Early Bird", line: "Deadline: February 15", tag: "View Dates & Rates", colors: "bg-yellow-300 text-navy-900", titleColors: "bg-sun-500 text-white", art: <Rays /> },
  { key: "bonus", top: "More Summer. More Fun!", title: "Bonus Week", line: "July 26–30", tag: "Limited Space", colors: "bg-teal-300 text-navy-900", titleColors: "bg-teal-600 text-white", art: <Palm /> },
];

export function SummerCards({ showEarlyBird }: { showEarlyBird: boolean }) {
  const shown = cards.filter((c) => showEarlyBird || c.key !== "early-bird");
  return (
    <ul className="flex flex-wrap justify-center gap-4">
      {shown.map((c) => (
        <li key={c.key} className="w-full max-w-[20rem] sm:w-[calc((100%-2rem)/3)] sm:max-w-[18rem] lg:max-w-[20rem]">
          <Link href="/parents#dates-rates" className={`relative flex aspect-[1.6/1] flex-col items-center justify-center overflow-hidden rounded-3xl px-3 text-center shadow-lg transition hover:-translate-y-1 hover:shadow-xl ${c.colors}`}>
            {c.art}
            {c.top ? <span className="relative font-fun text-base font-bold uppercase leading-tight sm:text-sm lg:text-base">{c.top}</span> : <span className="h-5" />}
            <span className={`relative mt-1 rounded-full px-4 py-0.5 font-fun text-2xl font-bold uppercase leading-tight shadow sm:text-xl lg:text-2xl ${c.titleColors}`}>{c.title}</span>
            <span className="relative mt-1.5 font-display text-lg font-extrabold leading-tight sm:text-base lg:text-lg">{c.line}</span>
            <span className="relative mt-1.5 rounded-full bg-white px-3 py-0.5 font-display text-sm font-extrabold text-navy-900 ring-2 ring-navy-900">{c.tag}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SunArt() {
  return (
    <svg aria-hidden viewBox="0 0 60 30" className="absolute left-1/2 top-1 h-9 w-[4.5rem] -translate-x-1/2">
      <circle cx="30" cy="18" r="9" fill="#fde047" />
      <g stroke="#fde047" strokeWidth="3" strokeLinecap="round">
        <path d="M30 2v4M16 8l3 3M44 8l-3 3M8 18h4M52 18h-4" />
      </g>
    </svg>
  );
}

function Rays() {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
      <g stroke="#f28a19" strokeWidth="2.5" strokeLinecap="round" opacity="0.6">
        <path d="M6 10l6 5M4 22l7 1M94 10l-6 5M96 22l-7 1" />
      </g>
    </svg>
  );
}

function Palm() {
  return (
    <svg aria-hidden viewBox="0 0 40 40" className="absolute bottom-1 right-1 h-12 w-12 opacity-90">
      <ellipse cx="22" cy="37" rx="14" ry="3" fill="#fde047" />
      <path d="M22 36c0-8 1-15 4-22" stroke="#92400e" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M26 14c-6-4-12-3-15 1 5-1 9 0 15-1Zm0 0c3-6 9-8 13-5-4 0-8 2-13 5Zm0 0c6-1 11 2 12 7-4-3-8-5-12-7Z" fill="#15803d" />
    </svg>
  );
}
