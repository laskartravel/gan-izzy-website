import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { pagePhotos } from "@/data/page-photos";
import { photos } from "@/data/photos";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Mini Gan Izzy (ages 3–4)",
  description: "Mini Gan Izzy: Gan Izzy's preschool division for children ages 3 and 4 (must be potty trained), with music, movement, water fun and Jewish pride.",
  alternates: { canonical: "/camp-experience/mini-gan-izzy" },
};

export default function MiniGanIzzyPage() {
  return (
    <>
      <PageHero photo={pagePhotos.mini.photo} photoAlt={pagePhotos.mini.alt} photoPosition={pagePhotos.mini.position} eyebrow="Preschool division · ages 3 & 4" title="Mini Gan Izzy: big smiles start small!">
        <p>A warm, nurturing, and exciting introduction to camp life for children ages 3 &amp; 4 years old (must be potty trained).</p>
      </PageHero>
      <section className="container-page mt-16 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="prose-camp text-lg">
          <p>Created especially for our youngest campers, Mini Gan Izzy is designed to give your child a joyful first camp experience in a safe and loving environment.</p>
          <p>Our little campers explore the world around them through hands-on activities, creative play, music, movement, water fun, and age-appropriate discovery projects that spark imagination and build confidence. Each day is thoughtfully planned to encourage curiosity, independence, and social growth.</p>
          <p>At Mini Gan Izzy, we proudly build strong Jewish pride from the very beginning. Through songs, stories, Shabbat celebrations, Mitzvah projects, and joyful Jewish traditions, children develop a love for their heritage in a fun and meaningful way.</p>
          <p>Mini Gan Izzy campers enjoy professional instructors, engaging specialty activities, and carefully adapted versions of the exciting programs Gan Izzy is known for, all tailored just for their age group. With our experienced, caring, and attentive counselors, your child will feel supported, secure, and excited to come back each day.</p>
        </div>
        {/* Dec 24 (Rabbi Lezell): no "Good to know" box; the age and potty training are in the header. */}
        <div className="flex flex-col gap-4 self-start">
          <a href={site.links.register} className="btn-sun w-full">Register for Mini Gan Izzy</a>
          <Link href="/parents#dates-rates" className="btn-outline w-full">View Dates, Rates &amp; Daily Hours</Link>
        </div>
      </section>
      <section aria-label="Mini Gan Izzy photos" className="container-page mt-14">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {[photos.miniBoysHug, photos.miniBaking, photos.miniSlide, photos.miniScooterGirl, photos.miniBallBoy, photos.miniTurtle, photos.miniPuppet].map((ph) => (
            <li key={ph.src}>
              <Image src={ph.src} alt={ph.alt} width={ph.width} height={ph.height} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw" className="aspect-[3/4] w-full rounded-2xl object-cover shadow-md" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
