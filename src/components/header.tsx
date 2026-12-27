"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { moreNav, nav } from "@/data/nav";
import { phoneHref, site } from "@/site.config";
import { Wordmark } from "./wordmark";

// Top of every page: the logo, the two main buttons and the menu (Register Now and
// Parent Login). On phones the menu folds into a "Menu" button, but both buttons stay visible.
export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]); // close the phone menu on back/forward too (a tap closes it right away, Dec 27)
  // The menu item for this page: the longest one the address starts with (Mini Gan Izzy, not Camp Experience).
  const activeHref = nav.filter((n) => path === n.href || path.startsWith(`${n.href}/`)).sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <header className="sticky top-0 z-40 bg-white/95 shadow-sm backdrop-blur print:hidden">
      <div className="container-page flex h-20 items-center gap-4 lg:h-28 xl:h-24">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0 transition hover:scale-105">
          <Wordmark />
        </Link>

        <div className="ml-auto flex items-center gap-2">
          <a href={site.links.parentLogin} className="btn-outline hidden whitespace-nowrap px-3.5 py-2 text-sm sm:inline-flex">Parent Login</a>
          <a href={site.links.register} className="btn-sun hidden whitespace-nowrap px-3.5 py-2 text-sm sm:inline-flex">Register Now</a>
          <button
            type="button"
            className="btn ml-1 border-2 border-navy-800 px-3 py-2 text-sm xl:hidden"
            aria-expanded={open}
            aria-controls="phone-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Computers: the menu has its own row so every page name fits in full (Dec 21, 2026). */}
      <nav aria-label="Main" className="hidden border-t border-sky-100 xl:block">
        <ul className="container-page flex items-center justify-between py-1">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={item.href === activeHref ? "page" : undefined}
                className="whitespace-nowrap rounded-full px-3 py-2 font-display text-[1.05rem] font-semibold text-navy-800 hover:bg-sky-50 aria-[current=page]:bg-sky-100"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Phones: the two main buttons get their own row so they are always in reach. */}
      <div className="grid grid-cols-2 gap-2 border-t border-sky-100 px-4 py-2 sm:hidden">
        <a href={site.links.register} className="btn-sun py-2 text-sm">Register Now</a>
        <a href={site.links.parentLogin} className="btn-outline py-2 text-sm">Parent Login</a>
      </div>

      {open && (
        <nav id="phone-menu" aria-label="Main menu" className="max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-sky-100 bg-white xl:hidden">
          <ul className="container-page py-3">
            {[...nav, ...moreNav].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 font-display text-lg font-semibold hover:bg-sky-50">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 grid grid-cols-2 gap-2 border-t border-sky-100 pt-4">
              <a href={site.links.parentLogin} className="btn-outline">Parent Login</a>
              <a href={phoneHref} className="btn-navy">Call the office</a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
