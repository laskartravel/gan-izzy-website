import Image from "next/image";
import Link from "next/link";
import { moreNav, nav } from "@/data/nav";
import { addressLine, phoneDisplay, phoneHref, site } from "@/site.config";
import { Wordmark } from "./wordmark";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-sky-500 text-white print:hidden">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark large light />
          <p className="mt-4 max-w-sm leading-relaxed">
            Gan Izzy summer day camp of Bucks County offers a range of exciting activities, field trips, swimming, sports, crafts, and workshops all in a warm and caring environment.
          </p>
          {/* The camp's own artwork, on the same blue as the footer (Rabbi Lezell, Dec 27). */}
          <Image src="/lubavitch-division.jpg" alt={`A Division of ${site.affiliate.name}`} width={1104} height={180} unoptimized className="mt-6 h-auto w-80 max-w-full" />
          <address className="mt-3 not-italic leading-relaxed">
            {addressLine}
            <br />
            <a href={phoneHref} className="text-white hover:underline">{phoneDisplay}</a>
            <br />
            <a href={`mailto:${site.email}`} className="text-white hover:underline">{site.email}</a>
          </address>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-lg font-bold text-white">Explore</h2>
          <ul className="mt-3 space-y-2">
            {[...nav, ...moreNav].map((item) => (
              <li key={item.href}><Link href={item.href} className="hover:text-white hover:underline">{item.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg font-bold text-white">Families &amp; staff</h2>
          <ul className="mt-3 space-y-2">
            <li><a href={site.links.register} className="hover:text-white hover:underline">Register Now</a></li>
            <li><a href={site.links.parentLogin} className="hover:text-white hover:underline">Parent Login</a></li>
            <li><a href={site.links.staffApplication} className="hover:text-white hover:underline">Staff Applications</a></li>
            <li><Link href="/work-at-camp" className="hover:text-white hover:underline">CITs &amp; Work at Camp</Link></li>
            <li><a href={site.links.staffLogin} className="hover:text-white hover:underline">Staff Login</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/30">
        <div className="container-page flex flex-col gap-2 py-5 text-sm sm:flex-row sm:justify-between">
          <p>© {year} {site.longName}. A 501(c)(3) nonprofit organization.</p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-white hover:underline">Privacy Policy</Link>
            <a href={site.affiliate.url} className="hover:text-white hover:underline">{site.affiliate.name}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
