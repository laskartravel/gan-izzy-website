import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { pagePhotos } from "@/data/page-photos";
import { faqs } from "@/data/content";
import { phoneDisplay, phoneHref } from "@/site.config";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers for Gan Izzy Day Camp parents: lunch, T-shirts, what to bring, transportation, pickups and more.",
  alternates: { canonical: "/parents/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero photo={pagePhotos.faq.photo} photoAlt={pagePhotos.faq.alt} photoPosition={pagePhotos.faq.position} eyebrow="Parents" title="Frequently asked questions" />
      <section className="container-page mt-12 max-w-3xl">
        <ul className="space-y-3">
          {faqs.map((f) => (
            <li key={f.q}>
              <details className="group card py-5">
                <summary className="cursor-pointer list-none font-display text-xl font-bold marker:hidden">
                  <span className="flex items-center justify-between gap-4">{f.q}<span aria-hidden className="text-2xl text-sky-600 transition group-open:rotate-45">+</span></span>
                </summary>
                <p className="mt-3 leading-relaxed text-navy-700">{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-lg">Didn’t find your answer? Call <a href={phoneHref} className="link">{phoneDisplay}</a> or <Link href="/contact" className="link">send us a message</Link>.</p>
      </section>
    </>
  );
}
