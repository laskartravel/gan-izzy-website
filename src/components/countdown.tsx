"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { daysHoursMinutes } from "@/lib/time-left";

const tones = {
  sun: "bg-sun-400 text-navy-900",
  sky: "bg-sky-500 text-white",
};

// Counts down to a start date (from src/site.config.ts). A camp whose date has passed shows nothing;
// one with no date yet says the date is coming soon.
export function Countdown({ label, startsAt, tone, link }: { label: string; startsAt: string | null; tone: keyof typeof tones; link?: { href: string; text: string } }) {
  const [now, setNow] = useState<number | null>(null); // null until the browser takes over (avoids a mismatch)

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, []);

  const target = startsAt ? new Date(startsAt).getTime() : null;
  // The page is built ahead of time, so the numbers are only worked out in the visitor's browser.
  const left = target === null ? null : now === null ? { days: 0, hours: 0, minutes: 0 } : daysHoursMinutes(target - now);
  if (target !== null && !left) return null;
  const dateText = startsAt ? new Date(startsAt).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "America/New_York" }) : "Dates coming soon";

  return (
    <div className={`flex flex-col rounded-[2rem] p-6 shadow-lg ${tones[tone]}`}>
      <p className="font-fun text-3xl font-bold leading-tight sm:text-4xl">{label}</p>
      <p className="mt-1 font-semibold opacity-90">{dateText}</p>
      {left && (
        <div className="mt-4 flex gap-3" role="timer" aria-live="off" aria-label={now === null ? undefined : `${left.days} days, ${left.hours} hours and ${left.minutes} minutes to go`}>
          {[{ value: left.days, unit: "days" }, { value: left.hours, unit: "hours" }, { value: left.minutes, unit: "minutes" }].map((p) => (
            <div key={p.unit} className="min-w-[4.5rem] flex-1 rounded-2xl bg-white/90 px-3 py-3 text-center text-navy-900">
              <span className="block font-fun text-4xl font-bold tabular-nums">{now === null ? "–" : p.value}</span>
              <span className="text-xs font-bold uppercase tracking-wider">{p.unit}</span>
            </div>
          ))}
        </div>
      )}
      {link && <Link href={link.href} className="mt-5 self-start rounded-full bg-white px-5 py-2 font-display font-bold text-navy-900 hover:bg-cream">{link.text}</Link>}
    </div>
  );
}
