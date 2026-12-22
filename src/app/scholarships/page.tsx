import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { pagePhotos } from "@/data/page-photos";
import { phoneDisplay, phoneHref, site } from "@/site.config";

export const metadata: Metadata = {
  title: "Scholarships & Donations",
  description: "Scholarships help families send their children to Gan Izzy Day Camp. How to ask for a scholarship, and how to donate so another child can have a summer at camp.",
  alternates: { canonical: "/scholarships" },
};

export default function ScholarshipsPage() {
  return (
    <>
      <PageHero photo={pagePhotos.scholarships.photo} photoAlt={pagePhotos.scholarships.alt} photoPosition={pagePhotos.scholarships.position} eyebrow="Scholarships & donations" title="No child should miss out on a summer at Gan Izzy">
        <p>Scholarships help families with tuition, and your donations make them possible.</p>
      </PageHero>
      <section className="container-page mt-14 grid gap-6 md:grid-cols-2">
        <div className="card">
          <h2 className="text-2xl font-extrabold">How scholarships work</h2>
          <p className="mt-2 leading-relaxed text-navy-700">The Scholarship Fund of Gan Izzy Day Camp and the Jewish Federation of Greater Philadelphia enables dozens of children to experience the summer of a lifetime at Gan Izzy Day Camp.</p>
          <p className="mt-3 leading-relaxed text-navy-700">If you need help with tuition, register using Rate B. You’ll have the option to fill out a scholarship application in the Parent Portal when you register. Questions? Call <a href={phoneHref} className="link">{phoneDisplay}</a> or email <a href={`mailto:${site.email}`} className="link">{site.email}</a>.</p>
        </div>
        <div className="card">
          <h2 className="text-2xl font-extrabold">Give a child a summer</h2>
          <p className="mt-2 leading-relaxed text-navy-700">No child should be denied the best camp experience! Join us in the great mitzvah of helping our local Jewish community children attend Gan Izzy Day Camp.</p>
          <p className="mt-3 leading-relaxed text-navy-700">Gan Izzy Day Camp is a 501(c)(3) nonprofit organization (tax ID {site.taxId}). Donations are tax-deductible.</p>
          <a href={site.links.scholarshipDonation} className="btn-sun mt-6">Donate to the scholarship fund</a>
        </div>
      </section>
    </>
  );
}
