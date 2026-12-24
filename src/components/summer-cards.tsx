import Image from "next/image";
import Link from "next/link";

// Three cards under the countdown, using the camp's own artwork (Rabbi Lezell, Dec 24). Each one
// opens Dates & Rates. The exact discount stays on the Parents page. The Early Bird card is left
// out once its deadline has passed; the other cards then sit centered.
const cards = [
  { key: "summer", src: "/home/summer-2027.png", width: 324, alt: "Summer 2027: June 21 – July 30. Save the Date!" },
  { key: "early-bird", src: "/home/early-bird.png", width: 324, alt: "Register & Save! Early Bird. Deadline: February 15. View dates & rates" },
  { key: "bonus", src: "/home/bonus-week.png", width: 326, alt: "More Summer. More Fun! Bonus Week: July 26–30. Limited space" },
];

export function SummerCards({ showEarlyBird }: { showEarlyBird: boolean }) {
  const shown = cards.filter((c) => showEarlyBird || c.key !== "early-bird");
  return (
    <ul className="flex flex-col items-center gap-[15px] sm:flex-row sm:justify-center">
      {shown.map((c) => (
        <li key={c.key} className="w-full max-w-[324px] sm:w-1/3">
          <Link href="/parents#dates-rates" className="block transition hover:-translate-y-1">
            <Image src={c.src} alt={c.alt} width={c.width} height={202} sizes="324px" className="h-auto w-full" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
