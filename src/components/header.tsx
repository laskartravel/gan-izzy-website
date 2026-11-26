"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/data/nav";
import { phoneDisplay, phoneHref, site } from "@/site.config";
import { Wordmark } from "./wordmark";

// Top of every page: phone and email, the menu, and the two main buttons (Register Now and
// Parent Login). On phones the menu folds into a "Menu" button, but both buttons stay visible.
export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]); // close the phone menu after choosing a page

  return (
    <header className="sticky top-0 z-40 bg-white/95 shadow-sm backdrop-blur">
      <div className="hidden bg-navy-800 text-sm text-white md:block">
        <div className="container-page flex h-9 items-center justify-between">
          <p>Newtown, Bucks County, PA</p>
          <p className="flex gap-6">
            <a href={phoneHref} className="hover:underline">{phoneDisplay}</a>
            <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>
          </p>
        </div>
      </div>

      <div className="container-page flex h-16 items-center gap-4 lg:h-20">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={path.startsWith(item.href) ? "page" : undefined}
                  className="whitespace-nowrap rounded-full px-3 py-2 font-display text-[1.05rem] font-semibold text-navy-800 hover:bg-sky-50 aria-[current=page]:bg-sky-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-2">
          <a href={site.links.parentLogin} className="btn-outline hidden whitespace-nowrap px-4 py-2 text-sm sm:inline-flex">Parent Login</a>
          <a href={site.links.register} className="btn-sun hidden whitespace-nowrap px-4 py-2 text-sm sm:inline-flex">Register Now</a>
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

      {/* Phones: the two main buttons get their own row so they are always in reach. */}
      <div className="grid grid-cols-2 gap-2 border-t border-sky-100 px-4 py-2 sm:hidden">
        <a href={site.links.register} className="btn-sun py-2 text-sm">Register Now</a>
        <a href={site.links.parentLogin} className="btn-outline py-2 text-sm">Parent Login</a>
      </div>

      {open && (
        <nav id="phone-menu" aria-label="Main menu" className="border-t border-sky-100 bg-white xl:hidden">
          <ul className="container-page py-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block rounded-xl px-3 py-3 font-display text-lg font-semibold hover:bg-sky-50">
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
