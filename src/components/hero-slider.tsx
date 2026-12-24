"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Slide } from "@/data/hero-slides";

// Full-width photos that change every 6 seconds, with the headline and buttons.
// Dots pick a photo; the pause button stops it (and it never moves for visitors who ask their
// device for less motion). A gentle white wave runs along the bottom edge.
export function HeroSlider({ slides, children }: { slides: Slide[]; children: React.ReactNode }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [playing, slides.length]);

  return (
    // On phones and tablets the photo sits on top and the words below it, so no words cover the
    // children's faces. On computers the words sit on the left of a wide photo, with a gentle
    // dark shade behind them only (Rabbi Lezell, Dec 24).
    <section aria-roledescription="carousel" aria-label="Camp photos" className="relative overflow-hidden bg-navy-900 lg:h-[max(28rem,31vw)]">
      <div className="relative h-64 sm:h-96 lg:absolute lg:inset-0 lg:h-auto">
        {slides.map((s, i) => (
          <Image
            key={s.image.src}
            src={s.image}
            alt={s.alt}
            fill
            sizes="100vw"
            priority={i === 0}
            placeholder="blur"
            className={`object-cover transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`}
            style={{ objectPosition: s.position }}
            aria-hidden={i !== current}
          />
        ))}
        <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-navy-900/60 via-navy-900/25 via-30% to-transparent to-50% lg:block" />
        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 lg:bottom-16">
          <button type="button" onClick={() => setPlaying(!playing)} className="rounded-full bg-navy-900/40 px-3 py-1 text-sm font-bold text-white hover:bg-navy-900/60">
            {playing ? "Pause" : "Play"}
          </button>
          {slides.map((s, i) => (
            <button
              key={s.image.src}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Photo ${i + 1} of ${slides.length}`}
              aria-current={i === current}
              className={`h-3 w-3 rounded-full border-2 border-white ${i === current ? "bg-white" : "bg-transparent"}`}
            />
          ))}
        </div>
      </div>
      <div className="container-page relative flex flex-col justify-center pb-16 pt-8 text-white lg:h-full lg:pb-20 lg:pt-0">{children}</div>
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-8 w-full fill-white sm:h-12">
        <path d="M0 30 C 240 0 480 0 720 30 C 960 60 1200 60 1440 30 V 60 H 0 Z" />
      </svg>
    </section>
  );
}
