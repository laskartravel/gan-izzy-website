import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mainSchedules, miniSchedules, scheduleCamps } from "@/data/downloads";
import { PrintButton } from "@/components/print-button";

// One week's schedule (Main Camp or Mini Gan Izzy), with a Print button (Rabbi Lezell, Dec 23).
// Printing shows only the schedule: the header, footer and buttons are hidden.

type Params = { camp: string; week: string };

function find({ camp, week }: Params) {
  const c = scheduleCamps.find((x) => x.slug === camp);
  const list = camp === "main-camp" ? mainSchedules : miniSchedules;
  const s = list.find((x) => `week-${x.week}` === week);
  return c && s ? { camp: c, schedule: s } : null;
}

export function generateStaticParams() {
  return [...mainSchedules.map((s) => ({ camp: "main-camp", week: `week-${s.week}` })), ...miniSchedules.map((s) => ({ camp: "mini-gan-izzy", week: `week-${s.week}` }))];
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const found = find(await params);
  return found ? { title: `${found.camp.title} schedule, ${found.schedule.label}`, robots: { index: false } } : {};
}

export default async function SchedulePage({ params }: { params: Promise<Params> }) {
  const found = find(await params);
  if (!found) notFound();
  const { camp, schedule } = found;
  return (
    <div className="container-page py-10 print:p-0">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <Link href="/camp-experience#schedules" className="link">← All schedules</Link>
          <h1 className="mt-3 text-3xl font-extrabold">
            {camp.title}: {schedule.label}
          </h1>
        </div>
        <PrintButton />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- a plain picture prints most reliably */}
      <img src={schedule.image} alt={`${camp.title} ${schedule.label} schedule`} width={1870} height={1445} className="mt-6 h-auto w-full rounded-xl border-2 border-sky-100 print:mt-0 print:rounded-none print:border-0" />
      <p className="mt-4 text-sm text-navy-700 print:hidden">
        <a href={schedule.image} className="link">Open the picture on its own</a>
      </p>
    </div>
  );
}
