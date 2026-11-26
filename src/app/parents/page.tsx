import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { whenToCall } from "@/data/content";
import { downloads } from "@/data/downloads";
import { season } from "@/data/season";
import { phoneDisplay, phoneHref, site } from "@/site.config";

export const metadata: Metadata = {
  title: "Parents",
  description: "Dates, rates, transportation, pre-care and after-care, payment policy, scholarships and contact numbers for Gan Izzy Day Camp parents.",
  alternates: { canonical: "/parents" },
};

const sections = [
  ["register", "Registration"], ["dates-rates", "Dates & rates"], ["transportation", "Busing & care"], ["payments", "Payments"],
  ["scholarships", "Scholarships"], ["refer", "Refer a friend"], ["communication", "Communication"], ["downloads", "Forms & downloads"], ["tax-id", "Tax ID"],
];

export default function ParentsPage() {
  return (
    <>
      <PageHero eyebrow="Parents place" title="Everything you need for a great summer">
        <p>Dates, rates, busing, forms and who to call. Still have a question? See the <Link href="/parents/faq" className="underline">frequently asked questions</Link>.</p>
      </PageHero>

      <nav aria-label="On this page" className="container-page mt-8">
        <ul className="flex flex-wrap gap-2">
          {sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="inline-block rounded-full bg-white px-4 py-2 text-sm font-bold shadow-sm hover:bg-sky-50">{label}</a></li>)}
        </ul>
      </nav>

      <section id="register" aria-labelledby="register-title" className="container-page mt-12">
        <div className="card grid gap-6 bg-navy-800 text-white md:grid-cols-[1.5fr_1fr] md:items-center">
          <div>
            <h2 id="register-title" className="text-3xl font-extrabold text-white">Registration is online</h2>
            <p className="mt-2 leading-relaxed text-sky-100">Register your campers, fill in their forms and pay through the Gan Izzy parent portal.</p>
          </div>
          <div className="flex flex-col gap-3">
            <a href={site.links.register} className="btn-sun">Register Now</a>
            <a href={site.links.parentLogin} className="btn border-2 border-white text-white hover:bg-white hover:text-navy-900">Parent Login</a>
          </div>
        </div>
      </section>

      <section id="dates-rates" aria-labelledby="rates-title" className="container-page mt-16">
        <p className="eyebrow">Dates &amp; rates</p>
        <h2 id="rates-title" className="section-title">{season.name}</h2>
        {season.isPast && (
          <p className="mt-4 rounded-2xl border-2 border-sun-400 bg-sun-300/40 p-4 font-semibold">
            These are last summer’s dates and rates. Summer 2027 dates and rates will be posted here soon; call the office for the latest.
          </p>
        )}
        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="card"><dt className="text-sm font-bold uppercase tracking-wider text-sky-700">Summer dates</dt><dd className="mt-1 font-display text-2xl font-extrabold">{season.dates}</dd></div>
          <div className="card"><dt className="text-sm font-bold uppercase tracking-wider text-sky-700">Daily hours</dt><dd className="mt-1 font-display text-2xl font-extrabold">{season.hours}</dd></div>
          <div className="card"><dt className="text-sm font-bold uppercase tracking-wider text-sky-700">Registration fee</dt><dd className="mt-1 text-lg font-semibold">{season.registrationFee}</dd></div>
        </dl>
        <div className="mt-6 overflow-x-auto rounded-3xl bg-white shadow-sm">
          <table className="w-full min-w-[32rem] text-left">
            <caption className="sr-only">{season.name} tuition</caption>
            <thead className="bg-sky-100 font-display text-lg">
              <tr><th scope="col" className="p-4">Session</th><th scope="col" className="p-4">Rate A</th><th scope="col" className="p-4">Rate B</th></tr>
            </thead>
            <tbody>
              {season.rates.map((r) => (
                <tr key={r.session} className="border-t border-sky-100">
                  <th scope="row" className="p-4"><span className="font-display text-lg font-bold">{r.session}</span><br /><span className="text-sm font-normal text-navy-700">{r.dates}</span></th>
                  <td className="p-4 text-lg font-semibold">{r.rateA}</td>
                  <td className="p-4 text-lg font-semibold">{r.rateB}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="card"><h3 className="text-xl font-extrabold">Rate A</h3><p className="mt-2 text-navy-700">{season.rateA}</p></div>
          <div className="card"><h3 className="text-xl font-extrabold">Rate B</h3><p className="mt-2 text-navy-700">{season.rateB} If you need additional assistance, please register using Rate B and complete a <a href="#scholarships" className="link">scholarship application</a>.</p></div>
          <div className="card"><h3 className="text-xl font-extrabold">Early bird discount</h3><p className="mt-2 text-navy-700">{season.earlyBird}</p></div>
        </div>
      </section>

      <section id="transportation" aria-labelledby="transport-title" className="container-page mt-16 grid gap-6 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Transportation</p>
          <h2 id="transport-title" className="section-title">Busing</h2>
          <ul className="mt-6 space-y-4">
            {season.transportation.map((t) => (
              <li key={t.name} className="card"><h3 className="text-xl font-extrabold">{t.name}</h3><p className="mt-1 font-semibold text-sky-700">{t.price}</p><p className="mt-1 text-navy-700">{t.details}</p></li>
            ))}
          </ul>
          <p className="mt-4 text-navy-700">Transportation is available from most locations. Please call <a href={phoneHref} className="link">{phoneDisplay}</a> or email <a href={`mailto:${site.email}`} className="link">{site.email}</a> to see if we offer busing from your area.</p>
        </div>
        <div>
          <p className="eyebrow">Pre-care &amp; after-care</p>
          <h2 className="section-title">Longer days</h2>
          <ul className="mt-6 space-y-4">
            {season.care.map((c) => (
              <li key={c.name} className="card"><h3 className="text-xl font-extrabold">{c.name} <span className="text-base font-bold text-sky-700">· {c.time}</span></h3><p className="mt-1 text-navy-700">{c.price}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="payments" aria-labelledby="payments-title" className="container-page mt-16">
        <p className="eyebrow">Payment &amp; cancellation policy</p>
        <h2 id="payments-title" className="section-title">Paying for camp</h2>
        <ul className="mt-6 space-y-3">
          {season.payment.map((line) => <li key={line} className="card py-4">{line}</li>)}
        </ul>
        <p className="mt-4 text-navy-700">Payments are made in the <a href={site.links.parentLogin} className="link">parent portal</a>.</p>
      </section>

      <section id="scholarships" aria-labelledby="scholarships-title" className="container-page mt-16 grid gap-6 md:grid-cols-2">
        <div className="card">
          <h2 id="scholarships-title" className="text-2xl font-extrabold">Scholarships</h2>
          <p className="mt-2 text-navy-700">The scholarship fund of the Jewish Federation of Greater Philadelphia enables dozens of children to experience the summer of a lifetime at Gan Izzy Day Camp. If you need help with tuition, register using Rate B and then fill out a scholarship application.</p>
          <a href={site.links.scholarshipApplication} className="btn-navy mt-5">Scholarship application</a>
        </div>
        <div className="card">
          <h2 className="text-2xl font-extrabold">Give a child a summer</h2>
          <p className="mt-2 text-navy-700">No child should be denied the best camp experience! Join us in the great mitzvah of helping our local Jewish community children attend Gan Izzy Day Camp.</p>
          <a href={site.links.scholarshipDonation} className="btn-outline mt-5">Donate to the scholarship fund</a>
        </div>
      </section>

      <section id="refer" aria-labelledby="refer-title" className="container-page mt-16">
        <div className="rounded-[2.5rem] bg-sun-400 p-8 sm:p-10">
          <h2 id="refer-title" className="text-3xl font-extrabold">Refer a friend</h2>
          <p className="mt-2 max-w-2xl text-lg">Summer is even better with friends! For every new family you refer, you and your friend each receive a discount on summer camp tuition.</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {season.referral.map((r) => <li key={r.when} className="rounded-2xl bg-white p-4"><p className="font-display text-lg font-extrabold">{r.discount}</p><p className="text-sm">{r.when}</p></li>)}
          </ul>
          <p className="mt-5 max-w-3xl">When your friend registers, they write “Refer a Friend” and your name in the “How did you hear about us?” question. The referred family must be new to Gan Izzy; discounts are per family, not per child, and can’t be added after registration. Summer camp only.</p>
        </div>
      </section>

      <section id="communication" aria-labelledby="comm-title" className="container-page mt-16 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 id="comm-title" className="text-2xl font-extrabold">Important numbers</h2>
          <dl className="mt-4 space-y-3">
            <div><dt className="text-sm font-bold uppercase tracking-wider text-sky-700">Camp office</dt><dd><a href={phoneHref} className="link">{phoneDisplay}</a></dd></div>
            <div><dt className="text-sm font-bold uppercase tracking-wider text-sky-700">Emergency cell</dt><dd><a href={`tel:+1${site.emergencyCell.replaceAll("-", "")}`} className="link">{site.emergencyCell}</a></dd></div>
            <div><dt className="text-sm font-bold uppercase tracking-wider text-sky-700">Fax</dt><dd>{site.fax}</dd></div>
            <div><dt className="text-sm font-bold uppercase tracking-wider text-sky-700">Email</dt><dd><a href={`mailto:${site.email}`} className="link">{site.email}</a></dd></div>
          </dl>
        </div>
        <div className="card">
          <h2 className="text-2xl font-extrabold">Please call the office when…</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-navy-700">{whenToCall.map((w) => <li key={w}>{w}</li>)}</ul>
          <p className="mt-4 text-navy-700">Any changes are shared with parents by email (please check daily) and by a flyer in your child’s backpack.</p>
        </div>
      </section>

      <section id="downloads" aria-labelledby="downloads-title" className="container-page mt-16 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 id="downloads-title" className="text-2xl font-extrabold">Forms &amp; downloads</h2>
          <ul className="mt-3 space-y-2">{downloads.map((d) => <li key={d.href}><a href={d.href} className="link">{d.label}</a></li>)}</ul>
          <p className="mt-4 text-navy-700">Camp T-shirts ($12 each; required on trip days, we recommend at least two) and swim shirts ($25, optional) are ordered before camp.</p>
        </div>
        <div id="tax-id" className="card">
          <h2 className="text-2xl font-extrabold">Tax ID number</h2>
          <p className="mt-2 font-display text-3xl font-extrabold tracking-wide">{site.taxId}</p>
          <p className="mt-2 text-navy-700">Gan Izzy Day Camp is a 501(c)(3) nonprofit organization. Donations are tax-deductible.</p>
        </div>
      </section>
    </>
  );
}
