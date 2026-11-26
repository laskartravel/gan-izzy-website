"use client";

import { useEffect, useState } from "react";
import { daysHoursMinutes } from "@/lib/time-left";

// Counts down to a start date (from src/site.config.ts). Shows nothing once the date has passed.
export function Countdown({ label, startsAt }: { label: string; startsAt: string }) {
  const target = new Date(startsAt).getTime();
  const [now, setNow] = useState<number | null>(null); // null until the browser takes over (avoids a mismatch)

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, []);

  // The page is built ahead of time, so the numbers are only worked out in the visitor's browser.
  const left = now === null ? { days: 0, hours: 0, minutes: 0 } : daysHoursMinutes(target - now);
  if (!left) return null;
  const parts = [
    { value: left.days, unit: "days" },
    { value: left.hours, unit: "hours" },
    { value: left.minutes, unit: "minutes" },
  ];
  const dateText = new Date(startsAt).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "America/New_York" });

  return (
    <div className="rounded-3xl bg-navy-800 p-5 text-white shadow-lg sm:p-6">
      <p className="font-display text-sm font-bold uppercase tracking-widest text-sun-300">{label}</p>
      <p className="mt-1 text-sm text-sky-100">{dateText}</p>
      <div className="mt-4 flex gap-3" role="timer" aria-live="off" aria-label={now === null ? undefined : `${left.days} days, ${left.hours} hours and ${left.minutes} minutes to go`}>
        {parts.map((p) => (
          <div key={p.unit} className="min-w-[4.5rem] flex-1 rounded-2xl bg-white/10 px-3 py-3 text-center">
            <span className="block font-display text-3xl font-extrabold tabular-nums sm:text-4xl">{now === null ? "–" : p.value}</span>
            <span className="text-xs uppercase tracking-wider text-sky-100">{p.unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
