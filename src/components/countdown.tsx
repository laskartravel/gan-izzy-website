"use client";

import { useEffect, useState } from "react";
import { daysHoursMinutes } from "@/lib/time-left";

// A slim strip under the home page photos: "The countdown to summer is ON!" with the live days,
// hours and minutes to the first day of camp (from src/site.config.ts; Rabbi Lezell, Dec 24).
// Once camp has started it shows nothing.
export function Countdown({ label, startsAt }: { label: string; startsAt: string }) {
  const [now, setNow] = useState<number | null>(null); // null until the browser takes over (avoids a mismatch)

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, []);

  // The page is built ahead of time, so the numbers are only worked out in the visitor's browser.
  const left = now === null ? { days: 0, hours: 0, minutes: 0 } : daysHoursMinutes(new Date(startsAt).getTime() - now);
  if (!left) return null;
  const parts = [
    { value: left.days, unit: "days", color: "bg-yellow-200" },
    { value: left.hours, unit: "hours", color: "bg-teal-200" },
    { value: left.minutes, unit: "minutes", color: "bg-orange-200" },
  ];

  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl bg-sky-100 px-5 py-3 sm:rounded-full sm:flex-row sm:justify-between sm:px-8">
      <p className="flex items-center gap-3 font-fun text-xl font-bold italic text-navy-900 sm:text-2xl">
        <Sun />
        {label}
      </p>
      <div className="flex gap-2" role="timer" aria-live="off" aria-label={now === null ? undefined : `${left.days} days, ${left.hours} hours and ${left.minutes} minutes to go`}>
        {parts.map((p) => (
          <span key={p.unit} className={`whitespace-nowrap rounded-full px-3 py-1 font-display text-sm font-extrabold uppercase text-navy-900 sm:px-4 sm:text-base ${p.color}`}>
            {now === null ? "–" : String(p.value).padStart(2, "0")} {p.unit}
          </span>
        ))}
      </div>
    </div>
  );
}

function Sun() {
  return (
    <svg aria-hidden viewBox="0 0 48 28" className="h-7 w-12 shrink-0">
      <path d="M8 26a16 16 0 0 1 32 0Z" fill="#f7a043" />
      <g stroke="#f7a043" strokeWidth="3" strokeLinecap="round">
        <path d="M24 2v4M10 7l3 3M38 7l-3 3M2 18h4M46 18h-4" />
      </g>
    </svg>
  );
}
