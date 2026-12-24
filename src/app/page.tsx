import Image from "next/image";
import Link from "next/link";
import { Countdown } from "@/components/countdown";
import { SummerCards } from "@/components/summer-cards";
import { BenefitsStrip } from "@/components/benefits-strip";
import { HeroSlider } from "@/components/hero-slider";
import { heroSlides } from "@/data/hero-slides";
import { Snapshot } from "@/components/snapshot";
import { activities, divisions, testimonials } from "@/data/content";
import { photos } from "@/data/photos";
import { season } from "@/data/season";
import { site } from "@/site.config";

const quickFacts = [
  { label: "Camp day", value: season.hours.replace(" – ", "–") },
  { label: "Ages", value: "3 to 13" },
  { label: "Trips", value: "Twice a week" },
  { label: "Lunch", value: "Kosher, included" },
];

// Shown with large photos, so only activities with a sharp camp photo (the rest are on Camp Experience).
const highlights = [
  { ...activities[1], photo: photos.poolSunny },
  { ...activities[2], photo: photos.playplaceGirls },
  { ...activities[0], photo: photos.soccerCourt },
  { ...activities[8], photo: photos.challahGroup },
];

// Built again at most every hour, so the Early Bird card goes away by itself after the deadline.
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      {heroSlides.length >= 2 ? <SlidesHero /> : <Hero />}
      {/* Under the photos: the countdown, three summer cards, then the parent benefits (Rabbi Lezell, Dec 24). */}
      {/* Sizes from the camp's 1,448-pixel-wide design: countdown 1,238 wide, cards 324 wide,
          benefits strip 1,386 wide; 26 px above the cards and 18 below. */}
      <section aria-labelledby="next-up" className="mx-auto mt-4 max-w-[1386px] px-4">
        <h2 id="next-up" className="sr-only">Summer 2027</h2>
        <div className="mx-auto max-w-[1238px]">
          <Countdown {...site.summerCountdown} />
        </div>
        <div className="mb-[18px] mt-[26px]">
          <SummerCards showEarlyBird={Date.now() < new Date(season.earlyBirdCardEnds).getTime()} />
        </div>
        <BenefitsStrip />
      </section>

      <section aria-labelledby="days" className="container-page mt-16">
        <p className="eyebrow">Every day at Gan Izzy</p>
        <h2 id="days" className="section-title max-w-2xl">Much more than a break from the school routine</h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <li key={h.title} className="overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgba(15,43,76,0.1)]">
              <Image src={h.photo.src} alt={h.photo.alt} width={h.photo.width} height={h.photo.height} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-extrabold">{h.title}</h3>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-navy-700">{h.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center"><Link href="/camp-experience" className="btn-sun px-10 py-5 text-xl shadow-lg ring-4 ring-sun-300 hover:scale-105 sm:text-2xl">See the full camp experience →</Link></p>
      </section>

      <section aria-labelledby="groups" className="mt-24 bg-sky-50 py-20">
        <div className="container-page">
          <p className="eyebrow">Divisions</p>
          <h2 id="groups" className="section-title">A group for every age</h2>
          <p className="mt-3 max-w-2xl text-lg text-navy-700">Age-appropriate groups where campers grow, make friends, and experience new adventures each summer.</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {divisions.map((d) => (
              <li key={d.name} className="rounded-3xl border-2 border-sky-100 bg-white p-5">
                <h3 className="text-lg font-extrabold leading-snug">{d.name}</h3>
                <p className="mt-1 text-sm font-bold text-sky-700">{d.group}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8"><Link href="/camp-experience#divisions" className="btn-sun px-7 py-3 text-lg">About each division →</Link></p>
        </div>
      </section>

      <section aria-labelledby="welcome" className="container-page mt-24 grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto h-96 w-full max-w-lg sm:h-[28rem]">
          <Snapshot photo={photos.friends5} tilt={-6} className="absolute left-0 top-6 w-60 sm:w-72" />
          <Snapshot photo={photos.shavingCreamBoys} tilt={5} className="absolute right-0 top-0 w-40 sm:w-48" />
          <Snapshot photo={photos.waterparkThumbsBoys} tilt={-2} className="absolute bottom-0 left-1/4 w-44 sm:w-52" />
        </div>
        <div>
          <p className="eyebrow">Welcome</p>
          <h2 id="welcome" className="section-title">“No one puts more care into the care of your child.”</h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-700">
            Gan Izzy Summer Day Camp is a comprehensive program designed to strengthen the body and soul. It provides your child with a rich and wholesome summer vacation of fun and excitement along with friendship and meaningful Jewish educational experiences.
          </p>
          <p className="mt-4 font-display text-lg font-bold">{site.director}, Camp Director</p>
          <Link href="/about" className="btn-outline mt-6">About our camp</Link>
        </div>
      </section>

      <section aria-labelledby="parents-say" className="mt-24 bg-sun-300/60 py-20">
        <div className="container-page">
          <p className="font-display text-sm font-bold uppercase tracking-widest text-sky-700">From our parents</p>
          <h2 id="parents-say" className="section-title">What families tell us</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <li key={t.by}>
                <figure className="h-full rounded-3xl bg-white p-6 shadow-md">
                  <blockquote className="leading-relaxed text-navy-800">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 font-display font-bold text-sky-700">— {t.by}, Gan Izzy parent</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="plan" className="container-page mt-24">
        <p className="eyebrow">Plan your summer</p>
        <h2 id="plan" className="section-title">Everything parents need, in one place</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/parents#dates-rates", title: "Dates & rates", text: "Sessions, weekly options, the early bird discount and payment plans." },
            { href: "/parents#transportation", title: "Busing, Pre-Care and After-Care", text: "General pickup, door-to-door busing, pre-care and after-care." },
            { href: "/parents/faq", title: "Questions", text: "Lunch, T-shirts, what to bring, pickups and more." },
            { href: "/contact#tour", title: "Visit camp", text: "Schedule a tour and see the camp for yourself." },
          ].map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="card block h-full transition hover:-translate-y-1 hover:shadow-xl">
                <h3 className="text-xl font-extrabold">{c.title}</h3>
                <p className="mt-2 text-navy-700">{c.text}</p>
                <span aria-hidden className="mt-4 inline-block font-display font-bold text-sky-700">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="register" className="container-page mt-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-sun-400 px-6 py-14 text-center sm:px-12">
          <div aria-hidden className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-sun-300" />
          <div aria-hidden className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-sun-500/60" />
          <div className="relative">
            <h2 id="register" className="text-3xl font-extrabold sm:text-4xl">Ready for a summer at Gan Izzy?</h2>
            <p className="mx-auto mt-3 max-w-xl text-lg">Register online, then sign in to the parent portal any time to manage forms and payments.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={site.links.register} className="btn-navy px-7 py-3 text-lg">Register Now</a>
              <a href={site.links.parentLogin} className="btn-outline px-7 py-3 text-lg">Parent Login</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** The home page's opening: full-width camp photos with the headline on top. */
function SlidesHero() {
  return (
    <HeroSlider slides={heroSlides}>
      <h1 className="max-w-md text-4xl font-extrabold leading-[1.05] text-white drop-shadow sm:text-5xl">Fun and friendship that last forever</h1>
      <p className="mt-4 max-w-sm text-lg font-semibold leading-relaxed text-white drop-shadow">{site.tagline}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={site.links.register} className="btn-sun px-7 py-3 text-lg">Register Now</a>
        <Link href="/contact#tour" className="btn border-2 border-white px-7 py-3 text-lg text-white hover:bg-white hover:text-navy-900">Schedule a tour</Link>
      </div>
    </HeroSlider>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-sky-500 pb-24 text-white">
      <div aria-hidden className="absolute -right-28 -top-36 h-56 w-56 rounded-full bg-sun-400 opacity-90 sm:-right-24 sm:-top-24 sm:h-72 sm:w-72 lg:-right-32 lg:-top-40 lg:h-[28rem] lg:w-[28rem] lg:opacity-100" />
      <div className="container-page relative grid items-center gap-12 pt-14 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
        <div>
          <h1 className="mt-3 text-5xl font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            Fun and friendship that last forever
          </h1>
          <p className="mt-5 max-w-xl text-xl font-semibold leading-relaxed text-white">{site.tagline} Swimming, sports, workshops and trips twice a week, in a warm and caring environment.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.links.register} className="btn-sun px-7 py-3 text-lg">Register Now</a>
            <Link href="/contact#tour" className="btn border-2 border-white px-7 py-3 text-lg text-white hover:bg-white hover:text-navy-900">Schedule a tour</Link>
          </div>
          <dl className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {quickFacts.map((f) => (
              <div key={f.label} className="rounded-2xl bg-white/15 px-3 py-3">
                <dt className="text-xs font-bold uppercase tracking-wider text-sky-100">{f.label}</dt>
                <dd className="mt-0.5 font-display text-lg font-bold leading-tight">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto h-[22rem] w-full max-w-md sm:h-[26rem]" aria-label="Photos from Summer 2026" role="group">
          <Snapshot photo={photos.tripGroup1} tilt={-7} className="absolute left-0 top-4 w-44 sm:w-56" />
          <Snapshot photo={photos.swim2} tilt={6} className="absolute right-0 top-0 w-40 sm:w-52" />
          <Snapshot photo={photos.waterpark3} tilt={4} className="absolute bottom-6 left-6 w-40 sm:w-48" />
          <Snapshot photo={photos.challah1} tilt={-4} className="absolute bottom-0 right-6 w-44 sm:w-52" />
        </div>
      </div>
    </section>
  );
}
