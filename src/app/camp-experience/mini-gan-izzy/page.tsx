import type { Metadata } from "next";
import Image from "next/image";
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
      <PageHero photo={pagePhotos.mini.photo} photoAlt={pagePhotos.mini.alt} eyebrow="Preschool division · ages 3 & 4" title="Mini Gan Izzy: big smiles start small!">
        <p>A warm, nurturing, and exciting introduction to camp life for children ages 3 &amp; 4 years old (must be potty trained).</p>
      </PageHero>
      <section className="container-page mt-16 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="prose-camp text-lg">
          <p>Created especially for our youngest campers, Mini Gan Izzy is designed to give your child a joyful first camp experience in a safe and loving environment.</p>
          <p>Our little campers explore the world around them through hands-on activities, creative play, music, movement, water fun, and age-appropriate discovery projects that spark imagination and build confidence. Each day is thoughtfully planned to encourage curiosity, independence, and social growth.</p>
          <p>At Mini Gan Izzy, we proudly build strong Jewish pride from the very beginning. Through songs, stories, Shabbat celebrations, Mitzvah projects, and joyful Jewish traditions, children develop a love for their heritage in a fun and meaningful way.</p>
          <p>Mini Gan Izzy campers enjoy professional instructors, engaging specialty activities, and carefully adapted versions of the exciting programs Gan Izzy is known for, all tailored just for their age group. With our experienced, caring, and attentive counselors, your child will feel supported, secure, and excited to come back each day.</p>
        </div>
        <aside className="card self-start">
          <h2 className="text-2xl font-extrabold">Good to know</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-navy-700">
            <li>Ages 3 &amp; 4, must be potty trained.</li>
            <li>Please send a change of clothing in a ziplock bag.</li>
            <li>Summer 2026 ran June 25 – July 24 (as listed on the Mini Gan Izzy flyer).</li>
          </ul>
          <a href={site.links.register} className="btn-sun mt-6 w-full">Register for Mini Gan Izzy</a>
        </aside>
      </section>
      <section aria-label="Mini Gan Izzy photos" className="container-page mt-14">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[photos.miniBoysHug, photos.miniPizzaGirl, photos.miniBaking, photos.miniPizza, photos.miniSlide, photos.miniPlayground].map((ph) => (
            <li key={ph.src}>
              <Image src={ph.src} alt={ph.alt} width={ph.width} height={ph.height} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw" className="aspect-[3/4] w-full rounded-2xl object-cover shadow-md" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
