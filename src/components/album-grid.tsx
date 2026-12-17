"use client";

import { useEffect, useRef, useState } from "react";

// An album's photos as a grid of cropped thumbnails. When there are large versions, tapping one opens
// the whole photo in a viewer: arrows (or the keyboard's arrow keys) and swiping on a phone go through
// the same album, and Close (or Escape) goes back to the grid (Rabbi Lezell, Dec 17, 2026). Albums
// with only small photos don't open (they look grainy enlarged).
export function AlbumGrid({ thumbnails, large, name }: { thumbnails: string[]; large: string[] | null; name: string }) {
  const count = thumbnails.length;
  const [open, setOpen] = useState<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const show = (i: number) => setOpen((i + count) % count);

  useEffect(() => {
    if (open === null) return;
    const current = open;
    closeButton.current?.focus();
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowLeft") setOpen((current - 1 + count) % count);
      if (e.key === "ArrowRight") setOpen((current + 1) % count);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, count]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
        {thumbnails.map((src, i) => {
          // eslint-disable-next-line @next/next/no-img-element -- photos stay on the old site's or Google's photo server
          const img = <img src={src} alt={`${name}, photo ${i + 1}`} referrerPolicy="no-referrer" width={200} height={150} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-xl object-cover transition-transform hover:scale-105" />;
          return (
            <li key={src}>
              {large ? <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} of ${count}`} className="block w-full overflow-hidden rounded-xl">{img}</button> : img}
            </li>
          );
        })}
      </ul>

      {large && open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${name}, photo ${open + 1} of ${count}`}
          className="fixed inset-0 z-50 flex flex-col bg-navy-900/95 text-white"
          onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const moved = e.changedTouches[0].clientX - touchStartX.current;
            if (moved > 50) show(open - 1);
            if (moved < -50) show(open + 1);
            touchStartX.current = null;
          }}
        >
          <div className="flex items-center justify-between p-4">
            <p className="font-display font-bold">{open + 1} of {count}</p>
            <button ref={closeButton} type="button" onClick={() => setOpen(null)} className="rounded-full bg-white px-5 py-2 font-display font-bold text-navy-900 hover:bg-cream">Close</button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-6 sm:px-20">
            {/* eslint-disable-next-line @next/next/no-img-element -- photos stay on Google's photo server; no-referrer because Google refuses some requests that name our site */}
            <img src={large[open]} alt={`${name}, photo ${open + 1}`} referrerPolicy="no-referrer" className="h-full w-full object-contain" />
            <button type="button" onClick={() => show(open - 1)} aria-label="Previous photo" className="absolute left-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 rounded-full bg-white/90 text-3xl font-bold text-navy-900 hover:bg-white sm:block">‹</button>
            <button type="button" onClick={() => show(open + 1)} aria-label="Next photo" className="absolute right-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 rounded-full bg-white/90 text-3xl font-bold text-navy-900 hover:bg-white sm:block">›</button>
          </div>
        </div>
      )}
    </>
  );
}
