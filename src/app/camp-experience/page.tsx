import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import poolGirlsCampShirts from "../../../public/slides/pool-girls-camp-shirts.jpg";
import { PageHero } from "@/components/page-hero";
import { pagePhotos } from "@/data/page-photos";
import { Snapshot } from "@/components/snapshot";
import { activities, divisions, trips } from "@/data/content";
import { photos } from "@/data/photos";
import { mainSchedules, miniSchedules } from "@/data/downloads";

export const metadata: Metadata = {
  title: "Camp Experience",
  description: "Swimming, sports, trips twice a week, baking, workshops and Jewish pride: a day at Gan Izzy Day Camp, with divisions from Mini Gan Izzy (ages 3–4) to Pioneers (girls age 13).",
  alternates: { canonical: "/camp-experience" },
};

// Each photo must match its activity (Swimming and Overnight Camping photos sent by the camp, Dec 16, 2026).
const activityPhotos = [photos.zoomedSoccer, photos.swimBoys, photos.tripGroup3Close, photos.challah2, photos.reptile1, photos.friends4, photos.crafts, photos.overnightCamping, photos.challah1];

// One smiling photo and one bright label color per division, in the same order as divisions in
// src/data/content.ts (Rabbi Lezell, Dec 17, 2026: colorful cards; photos chosen by the camp).
const divisionCards = [
  { photo: photos.miniPlayground, position: "center 30%", color: "bg-pink-500" },
  { photo: photos.transitionalPoolBoy, position: "center 40%", color: "bg-sun-500" },
  { photo: photos.friends5, position: "center 0%", color: "bg-emerald-600" },
  { photo: photos.seniorThreeGirls, position: "center 30%", color: "bg-sky-600" },
  { photo: photos.pioneerFourGirls, position: "center 5%", color: "bg-purple-600" },
  { photo: photos.lifeVests, position: "center 62%", color: "bg-teal-600" },
];

export default function CampExperiencePage() {
  return (
    <>
      <PageHero photo={pagePhotos.campExperience.photo} photoAlt={pagePhotos.campExperience.alt} photoPosition={pagePhotos.campExperience.position} eyebrow="Camp experience" title="There’s never a dull moment at Gan Izzy">
        <p>A range of exciting activities, field trips, swimming, sports, crafts, and workshops, all in a warm and caring environment.</p>
      </PageHero>

      <section id="schedules" aria-labelledby="schedules-title" className="container-page mt-16">
        <div className="rounded-[2.5rem] bg-sky-50 p-8 sm:p-10">
          <p className="eyebrow">Weekly schedules</p>
          <h2 id="schedules-title" className="section-title">Summer schedules</h2>
          <p className="mt-3 max-w-2xl text-lg text-navy-700">Take a look at last summer’s schedules to get a feel for what your child can look forward to at Gan Izzy.</p>
          <p className="mt-3 text-lg font-bold text-navy-900">Click on a week to open its schedule. You can print it from there.</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[{ title: "Main Camp", list: mainSchedules }, { title: "Mini Gan Izzy (Ages 3–4)", list: miniSchedules }].map((g) => (
              <div key={g.title}>
                <h3 className="text-xl font-extrabold">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {g.list.map((s) => <li key={s.href}><a href={s.href} aria-label={`${g.title} ${s.label} schedule`} className="btn-navy whitespace-nowrap px-6 py-3.5 text-lg shadow-md">{s.label}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="activities" aria-labelledby="activities-title" className="container-page mt-16">
        <p className="eyebrow">Activities &amp; adventures</p>
        <h2 id="activities-title" className="section-title">What campers do</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {activities.map((a, i) => (
            <li key={a.title} className="card flex gap-5">
              {activityPhotos[i] && <Snapshot photo={activityPhotos[i]} tilt={i % 2 ? 3 : -3} className="w-32 shrink-0 self-start sm:w-44" />}
              <div>
                <h3 className="text-2xl font-extrabold">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-700">{a.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="trips-title" className="container-page mt-16">
        <div className="rounded-[2.5rem] bg-sun-400 p-8 sm:p-12">
          <h2 id="trips-title" className="text-3xl font-extrabold">Two trip days a week</h2>
          <p className="mt-2 max-w-2xl text-lg">Trips vary by age group. Places Gan Izzy campers have gone include:</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {trips.map((t) => <li key={t} className="rounded-full bg-white px-4 py-2 font-display font-bold">{t}</li>)}
          </ul>
        </div>
      </section>

      <section id="divisions" aria-labelledby="divisions-title" className="container-page mt-20">
        <p className="eyebrow">Our divisions</p>
        <h2 id="divisions-title" className="section-title">Entering preschool to age 13</h2>
        <p className="mt-3 max-w-3xl text-lg text-navy-700">Age-appropriate groups with our core values of safety, fun, friendship, encouragement, and Jewish pride. Every division includes sports, creative arts and crafts, swim and water fun, trips, games and performances, and lots of camp spirit.</p>
        <ul className="mt-8 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {divisions.map((d, i) => (
            <li key={d.name} className="overflow-hidden rounded-[2rem] bg-white shadow-[0_8px_30px_rgba(23,142,224,0.15)]">
              <Image src={divisionCards[i].photo.src} alt={divisionCards[i].photo.alt} width={divisionCards[i].photo.width} height={divisionCards[i].photo.height} sizes="(min-width: 1024px) 330px, (min-width: 640px) 50vw, 100vw" className="aspect-[2/1] w-full object-cover" style={{ objectPosition: divisionCards[i].position }} />
              <div className={`${divisionCards[i].color} px-5 py-3 text-white`}>
                <h3 className="text-xl font-extrabold text-white">{d.name}</h3>
                {d.group && <p className="font-bold">{d.group}</p>}
              </div>
              <div className="p-5">
                <p className="text-[0.95rem] leading-relaxed text-navy-700">{d.text}</p>
                {d.more && <Link href={d.more.href} className="btn-sun mt-4">{d.more.label} →</Link>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="jewish-life" aria-labelledby="jewish-title" className="container-page mt-20 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Jewish pride at Gan Izzy</p>
          <h2 id="jewish-title" className="section-title">Where Jewish identity is celebrated every day</h2>
          <div className="prose-camp">
            <p>Jewish pride is woven into everyday camp life at Gan Izzy. Campers experience Judaism through fun, hands-on activities that are joyful, meaningful, and age-appropriate.</p>
            <p>Through challah baking, Shabbat celebrations, Jewish songs, stories, art projects, food art activities, themed carnivals and Israel-focused activities, children build a strong connection to their Jewish heritage.</p>
            <p className="font-display text-xl font-bold text-navy-900">Our goal is simple: for every child to leave camp feeling proud to be Jewish.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Snapshot photo={photos.challah1} tilt={-3} className="self-start" />
          <Snapshot photo={photos.challah2} tilt={3} className="mt-8" />
        </div>
      </section>

      <section aria-labelledby="sports-title" className="mt-20 bg-sky-50 py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow">Sports &amp; athletics</p>
            <h2 id="sports-title" className="section-title">Teamwork, sportsmanship &amp; confidence</h2>
            <div className="prose-camp">
              <p>At Gan Izzy, sports are more than just games. They’re a place where campers build confidence, teamwork, coordination, and good sportsmanship. Our athletics program is upbeat, inclusive, and designed so every child can shine.</p>
              <p>Campers learn fundamentals through age-appropriate drills and games. We focus on effort, improvement, and enjoying the game, not just winning. Activities are adjusted by age group so younger campers feel successful and older campers stay challenged.</p>
            </div>
          </div>
          <Image src={poolGirlsCampShirts} alt="Four girls in Camp Gan Izzy shirts cheering in the pool" sizes="(min-width: 1024px) 40vw, 100vw" placeholder="blur" className="w-full self-center rounded-[2rem] object-cover shadow-xl" />
        </div>
      </section>

    </>
  );
}
