import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { pagePhotos } from "@/data/page-photos";
import { winter } from "@/data/season";
import { addressLine, phoneDisplay, phoneHref, site } from "@/site.config";

export const metadata: Metadata = {
  title: "Winter Day Camp",
  description: "Gan Izzy Winter Day Camp: three days, three trips. For Jewish boys and girls aged 5–12. Winter 2027 dates coming soon.",
  alternates: { canonical: "/winter-camp" },
};

export default function WinterCampPage() {
  const facts = [
    { label: "Dates", value: winter.dates },
    { label: "Hours", value: winter.hours },
    { label: "Ages", value: winter.ages },
    { label: "Tuition", value: winter.tuition },
    { label: "Lunch", value: winter.lunch },
    { label: "Location", value: addressLine },
  ];
  return (
    <>
      <PageHero photo={pagePhotos.winter.photo} photoAlt={pagePhotos.winter.alt} photoPosition={pagePhotos.winter.position} eyebrow="Year-round fun" title={`${winter.name}: three days, three amazing adventures`}>
        <p>Adventure, friendships, and Gan Izzy spirit, all winter long!</p>
      </PageHero>
      <section className="container-page mt-16">
        <h2 className="section-title">A new adventure every day</h2>
        <p className="mt-2 text-navy-700">Last winter&apos;s trips, {winter.lastWinter}:</p>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {winter.days.map((d) => (
            <li key={d.day} className="card">
              <p className="eyebrow">{d.day}</p>
              <h3 className="mt-1 text-2xl font-extrabold">{d.place}</h3>
              <p className="mt-2 text-navy-700">{d.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="container-page mt-14 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="card">
          <h2 className="text-2xl font-extrabold">Camp at a glance</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label}><dt className="text-sm font-bold uppercase tracking-wider text-sky-700">{f.label}</dt><dd className="mt-0.5 text-lg">{f.value}</dd></div>
            ))}
          </dl>
          <p className="mt-6 rounded-2xl bg-sun-300/60 p-4"><strong>T-shirt reminder:</strong> {winter.shirt}</p>
        </div>
        <div className="card self-start bg-sky-500 text-white">
          <h2 className="text-2xl font-extrabold text-white">Winter camp registration</h2>
          {/* Registration was on the old site, which goes away when ganizzy.info moves here (Dec 30, 2026). */}
          <p className="mt-2 text-sky-100">Registration opens once the Winter 2027 dates are set. Questions? Call <a href={phoneHref} className="underline">{phoneDisplay}</a> or email <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.</p>
        </div>
      </section>
      <section className="container-page mt-14">
        <p className="text-navy-700">Looking for Hebrew School? Visit <a href={site.links.hebrewSchool} className="link">funhebrewschool.com</a>.</p>
      </section>
    </>
  );
}
