"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Slide } from "@/data/hero-slides";

// Full-width photos that change every 6 seconds, with the headline and buttons on top.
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
    <section aria-roledescription="carousel" aria-label="Camp photos" className="relative h-[40rem] overflow-hidden bg-navy-900 sm:h-[38rem] lg:h-[44rem]">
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
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy-900/45 via-navy-900/10 to-transparent" />
      <div className="container-page relative flex h-full flex-col justify-center pb-20 text-white">{children}</div>
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-8 w-full fill-white sm:h-12">
        <path d="M0 30 C 240 0 480 0 720 30 C 960 60 1200 60 1440 30 V 60 H 0 Z" />
      </svg>
      <div className="absolute bottom-20 left-1/2 flex -translate-x-1/2 items-center gap-3">
        <button type="button" onClick={() => setPlaying(!playing)} className="rounded-full bg-white/20 px-3 py-1 text-sm font-bold text-white hover:bg-white/30">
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
    </section>
  );
}
