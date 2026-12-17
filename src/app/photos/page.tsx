import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { pagePhotos } from "@/data/page-photos";
import { galleries, galleryName, thumbnail } from "@/data/galleries";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Photos & Videos",
  description: "Photo galleries from every Gan Izzy summer and winter camp, plus our promo video.",
  alternates: { canonical: "/photos" },
};

export default function PhotosPage() {
  return (
    <>
      <PageHero photo={pagePhotos.photos.photo} photoAlt={pagePhotos.photos.alt} photoPosition={pagePhotos.photos.position} eyebrow="Photos & videos" title="Gan Izzy summers, in pictures">
        <p>{galleries.reduce((n, g) => n + g.photos.length, 0).toLocaleString()} photos from {galleries.length} seasons of camp.</p>
      </PageHero>
      <section aria-labelledby="galleries-title" className="container-page mt-12">
        <h2 id="galleries-title" className="section-title">Photo galleries</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleries.map((g) => (
            <li key={g.slug}>
              <Link href={`/photos/${g.slug}`} className="card block p-3 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="grid grid-cols-3 gap-1 overflow-hidden rounded-2xl">
                  {g.photos.slice(0, 6).map((src) => (
                    // eslint-disable-next-line @next/next/no-img-element -- photos stay on the old site's or Google's photo server
                    <img key={src} src={thumbnail(g, src)} alt="" referrerPolicy="no-referrer" width={200} height={150} loading="lazy" className="aspect-square h-full w-full object-cover" />
                  ))}
                </div>
                <h3 className="mt-3 px-2 text-xl font-extrabold">{galleryName(g)}</h3>
                <p className="px-2 pb-2 text-sm text-navy-700">{g.photos.length} photos</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="videos" aria-labelledby="videos-title" className="container-page mt-16">
        <h2 id="videos-title" className="section-title">Videos</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {site.videos.map((v) => (
            <li key={v.src} className="card p-3">
              <video controls preload="none" className="aspect-video w-full rounded-2xl bg-navy-900" aria-label={v.title}>
                <source src={v.src} type="video/mp4" />
              </video>
              <h3 className="mt-3 px-2 pb-1 text-xl font-extrabold">{v.title}</h3>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
