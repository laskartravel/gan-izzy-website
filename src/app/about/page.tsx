import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import courtsWide from "../../../public/photos/courts-wide.jpg";
import { PageHero } from "@/components/page-hero";
import { pagePhotos } from "@/data/page-photos";
import { Snapshot } from "@/components/snapshot";
import { testimonials } from "@/data/content";
import { photos } from "@/data/photos";
import { addressLine, phoneDisplay, phoneHref, site } from "@/site.config";

export const metadata: Metadata = {
  title: "About Our Camp",
  description: "Welcome to Gan Izzy Summer Day Camp of Bucks County: our mission, our staff and our camp facility in Newtown, PA.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero photo={pagePhotos.about.photo} photoAlt={pagePhotos.about.alt} photoPosition={pagePhotos.about.position} eyebrow="About our camp" title="A day camp for Jewish children, celebrating our traditions">
        <p>Gan Izzy Day Camp is part of the largest and fastest growing network of Jewish day camps in the world.</p>
      </PageHero>

      <section aria-labelledby="welcome" className="container-page mt-16 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="prose-camp">
          <h2 id="welcome" className="section-title">Welcome to Gan Izzy</h2>
          <p>Our camp enjoys a well-earned reputation as a trend setter with innovative ideas, creative programs, and new activities being introduced continuously. Children have been known to wait all year to come back to Gan Izzy! Campers will enjoy a range of exciting activities and field trips in a warm and caring environment.</p>
          <p className="font-display text-xl font-bold text-navy-900">The real secret to our success lies in our outstanding staff.</p>
          <p>We believe that camp should do a lot more than fun &amp; games. A camp should be a place where children learn the importance of caring, sharing, tolerance, patience and working with others. A camp should bring out the best in each child&apos;s character and personality. A Jewish day camp should be a place where this can be experienced with the richness and excitement of Judaism.</p>
          <p>And finally, camp should be a truly enjoyable and unforgettable experience… and that&apos;s what Gan Izzy Summer Day Camp is all about!</p>
          <p>If you have any concerns, questions or suggestions, please feel free to call or email.</p>
          <p className="font-display text-lg font-bold text-navy-900">{site.director}, Camp Director<br />
            <a href={phoneHref} className="link">{phoneDisplay}</a> · <a href={`mailto:${site.email}`} className="link">{site.email}</a>
          </p>
        </div>
        <div className="relative mx-auto h-96 w-full max-w-sm sm:h-[30rem] sm:max-w-md">
          <Snapshot photo={photos.lifeVests} tilt={-5} className="absolute left-0 top-0 w-56 sm:w-64" />
          <Snapshot photo={photos.climb} tilt={6} className="absolute right-0 top-28 w-40 sm:top-32 sm:w-48" />
          <Snapshot photo={photos.challah1} tilt={-2} className="absolute bottom-0 left-6 w-52 sm:w-64" />
        </div>
      </section>

      <section id="mission" aria-labelledby="mission-title" className="container-page mt-20">
        <div className="rounded-[2.5rem] bg-sky-500 p-8 text-white sm:p-12">
          <p className="font-display text-sm font-bold uppercase tracking-widest text-sun-300">Mission statement</p>
          <h2 id="mission-title" className="sr-only">Mission statement</h2>
          <p className="mt-3 max-w-4xl font-display text-2xl font-semibold leading-snug sm:text-3xl">
            Camp Gan Izzy of Bucks County is a summer camp dedicated to enriching the lives of children from diverse Jewish backgrounds and affiliations through a stimulating camping experience. Our focus on child safety and program quality is unparalleled.
          </p>
        </div>
      </section>

      <section id="staff" aria-labelledby="staff-title" className="container-page mt-20">
        <p className="eyebrow">Our staff</p>
        <h2 id="staff-title" className="section-title">Caring counselors · Small groups · Strong supervision</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-navy-700">Gan Izzy Day Camp of Bucks County prides itself on having an exceptional staff team. Our counselors and specialists come with prior experience, a love for children, and a commitment to creating a safe, fun, and uplifting summer, filled with Jewish pride.</p>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          <li className="card"><h3 className="text-xl font-extrabold">Small, well-staffed bunks</h3><p className="mt-2 text-navy-700">Bunk sizes are kept small and well staffed, so every child is known, supported, and encouraged. Our team focuses on positive guidance, safety, and helping each camper feel confident and included.</p></li>
          <li className="card"><h3 className="text-xl font-extrabold">Experienced leadership</h3><p className="mt-2 text-navy-700">Our Camp Director brings years of day camp experience and provides strong, hands-on leadership, setting the tone for a warm, organized, and exciting summer.</p></li>
          <li className="card"><h3 className="text-xl font-extrabold">Training that makes a difference</h3><p className="mt-2 text-navy-700">We take great pride in recruiting, training, and retaining dedicated high-quality staff. Our training program builds strong skills in supervision, communication, and creating an environment where campers thrive.</p></li>
        </ul>
      </section>

      <section id="facility" aria-labelledby="facility-title" className="container-page mt-20 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Camp facility</p>
          <h2 id="facility-title" className="section-title">In the heart of Bucks County</h2>
          <div className="prose-camp">
            <p>Gan Izzy Day Camp is located at the {site.building}, {addressLine}, a spacious and well-maintained campus that is uniquely suited for a great day camp experience.</p>
            <p>Our spacious indoor and newly renovated outdoor facilities let us provide campers with summer fun, whatever the weather is outside. Our bunk rooms and indoor facility are fully air conditioned.</p>
            <p>We swim in a full-size swimming pool, and swimming is monitored by trained and licensed aquatics professionals.</p>
          </div>
        </div>
        <Image src={courtsWide} alt="The outdoor basketball courts with several hoops, and the fields beyond" sizes="(min-width: 1024px) 50vw, 100vw" placeholder="blur" className="w-full rounded-[2rem] object-cover shadow-xl" />
      </section>

      <section id="families" aria-labelledby="families-title" className="mt-20 bg-sky-50 py-16">
        <div className="container-page">
          <p className="eyebrow">Parent testimonials</p>
          <h2 id="families-title" className="section-title">In our parents&apos; words</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <li key={t.by} className="card">
                <figure>
                  <blockquote className="leading-relaxed text-navy-800">“{t.quote}”</blockquote>
                  <figcaption className="mt-3 font-display font-bold text-sky-700">— {t.by}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="mt-8"><Link href="/contact#tour" className="btn-navy">Schedule a tour</Link></p>
        </div>
      </section>
    </>
  );
}
