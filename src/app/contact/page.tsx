import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHero } from "@/components/page-hero";
import { pagePhotos } from "@/data/page-photos";
import { Snapshot } from "@/components/snapshot";
import { photos } from "@/data/photos";
import { addressLine, phoneDisplay, phoneHref, site } from "@/site.config";
import { sendContact, sendTour } from "./actions";

export const metadata: Metadata = {
  title: "Contact Us & Schedule a Tour",
  description: `Contact Gan Izzy Day Camp at ${addressLine}, call ${phoneDisplay}, or schedule a tour.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const mapQuery = encodeURIComponent(`${site.building}, ${addressLine}`);
  return (
    <>
      <PageHero photo={pagePhotos.contact.photo} photoAlt={pagePhotos.contact.alt} photoPosition={pagePhotos.contact.position} eyebrow="Contact us" title="We’d love to hear from you">
        <p>Questions, concerns or suggestions? Call, email, or send a message below.</p>
      </PageHero>
      {/* Dec 16, 2026 (Rabbi Lezell): the message and tour forms side by side, the camp office below. */}
      <section className="container-page mt-12 grid items-start gap-8 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-2xl font-extrabold">Send us a message</h2>
          <div className="mt-4"><InquiryForm kind="contact" action={sendContact} submitLabel="Send message" /></div>
        </div>
        <div id="tour" className="card">
          <h2 className="text-2xl font-extrabold">Schedule a tour</h2>
          <p className="mt-1 text-navy-700">Tell us when works for you and we’ll get back to you to confirm.</p>
          <div className="mt-4"><InquiryForm kind="tour" action={sendTour} submitLabel="Request a tour" /></div>
        </div>
      </section>
      <section className="container-page mt-8 grid items-center gap-8 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-2xl font-extrabold">Camp office</h2>
          <address className="mt-3 not-italic leading-relaxed text-navy-800">
            {site.building}<br />{addressLine}
          </address>
          <p className="mt-3"><a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} className="link">Map and directions</a></p>
          <dl className="mt-4 space-y-2">
            <div><dt className="inline font-bold">Phone: </dt><dd className="inline"><a href={phoneHref} className="link">{phoneDisplay}</a></dd></div>
            <div><dt className="inline font-bold">Email: </dt><dd className="inline"><a href={`mailto:${site.email}`} className="link">{site.email}</a></dd></div>
            <div><dt className="inline font-bold">Fax: </dt><dd className="inline">{site.fax}</dd></div>
          </dl>
          <p className="mt-4 text-navy-700">{site.director}, Camp Director</p>
        </div>
        <div className="relative mx-auto hidden h-72 w-full max-w-xs lg:block">
          <Snapshot photo={photos.friends1} tilt={-5} className="absolute left-0 top-0 w-40" />
          <Snapshot photo={photos.tripGroup3} tilt={4} className="absolute bottom-0 right-0 w-48" />
        </div>
      </section>
    </>
  );
}
