import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { pagePhotos } from "@/data/page-photos";
import { Snapshot } from "@/components/snapshot";
import { photos } from "@/data/photos";
import { phoneDisplay, phoneHref, site } from "@/site.config";

export const metadata: Metadata = {
  title: "CITs & Work at Camp",
  description: "Apply to be a counselor at Gan Izzy Day Camp of Bucks County, or join the Counselor in Training (CIT) program for girls finishing 7th and 8th grade.",
  alternates: { canonical: "/work-at-camp" },
};

const whyCit = [
  "Gain experience for future jobs and college resumes.",
  "Gain valuable hours that look great on job applications.",
  "Make Jewish friends and become part of the Camp Gan Izzy family.",
  "Spend the day working hard and playing hard.",
  "Change a life this summer!",
];

export default function WorkAtCampPage() {
  return (
    <>
      <PageHero photo={pagePhotos.work.photo} photoAlt={pagePhotos.work.alt} photoPosition={pagePhotos.work.position} eyebrow="CITs & work at camp" title="Apply now for an experience of a lifetime!">
        <p>Join an exceptional staff team creating a safe, fun, and uplifting summer, filled with Jewish pride.</p>
      </PageHero>

      <section aria-labelledby="staff-title" className="container-page mt-14 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="eyebrow">Counselors &amp; junior counselors</p>
          <h2 id="staff-title" className="section-title">Be a Gan Izzy counselor</h2>
          <div className="prose-camp">
            <p>We take great pride in recruiting, training, and retaining dedicated high-quality staff. Our counselors and specialists come with prior experience, a love for children, and a commitment to creating a safe, fun summer.</p>
            <p>Positions: Counselor, and Junior Counselor (high school). The application asks about your experience working with children, two references (not relatives), and includes a background check authorization.</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={site.links.staffApplication} className="btn-sun px-7 py-3 text-lg">Apply to Work at Camp</a>
            <a href={site.links.staffLogin} className="btn-outline px-7 py-3 text-lg">Staff Login</a>
            <a href={site.links.citRegistration} className="btn-navy px-7 py-3 text-lg">Apply to Be a CIT</a>
          </div>
        </div>
        <div className="relative mx-auto h-80 w-full max-w-sm">
          <Snapshot photo={photos.citWaterparkGroup} tilt={-5} className="absolute left-0 top-0 w-52" />
          <Snapshot photo={photos.citPoolBeachBall} tilt={5} className="absolute bottom-0 right-0 w-52" />
        </div>
      </section>

      <section id="cit" aria-labelledby="cit-title" className="container-page mt-20">
        <div className="rounded-[2.5rem] bg-sky-50 p-8 sm:p-12">
          <p className="eyebrow">Counselor in Training (CIT) program</p>
          <h2 id="cit-title" className="section-title">For girls finishing 7th &amp; 8th grade</h2>
          <div className="mt-4 grid gap-8 lg:grid-cols-2">
            <div className="prose-camp">
              <p>The CIT program introduces leadership-minded teenagers to the daily activities of what it is like to be a camp counselor. CITs are assigned to a group of campers and follow the group throughout the day, assisting its counselors with games, sports, workshops, crafts, snack and lunch times, and on all of the trips.</p>
              <p>Any teenager who is willing to learn and become more responsible is welcome to join our fun and structured program focused on team-building and character development.</p>
            </div>
            <div>
              <h3 className="text-xl font-extrabold">Why be a CIT?</h3>
              <ul className="mt-3 space-y-2">{whyCit.map((w) => <li key={w} className="flex gap-2"><span aria-hidden className="text-sun-500">★</span>{w}</li>)}</ul>
              <a href={site.links.citRegistration} className="btn-navy mt-6 px-7 py-3 text-lg">Apply to Be a CIT</a>
              <p className="mt-3 text-sm text-navy-700">Opens the Parent Portal. Parents create an account (or log in), register their daughter, and choose CIT.</p>
            </div>
          </div>
        </div>
      </section>

      <p className="container-page mt-10 text-navy-700">Questions about working at camp? Call <a href={phoneHref} className="link">{phoneDisplay}</a> or email <a href={`mailto:${site.email}`} className="link">{site.email}</a>.</p>
    </>
  );
}
