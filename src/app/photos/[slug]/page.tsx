import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { findGallery, galleries, galleryName } from "@/data/galleries";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return galleries.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = findGallery((await params).slug);
  if (!g) return {};
  return { title: `${galleryName(g)} photos`, description: `${g.photos.length} photos from Gan Izzy ${galleryName(g)}.`, alternates: { canonical: `/photos/${g.slug}` } };
}

export default async function GalleryPage({ params }: Props) {
  const g = findGallery((await params).slug);
  if (!g) notFound();
  const name = galleryName(g);
  return (
    <>
      <PageHero eyebrow="Photo gallery" title={name}>
        <p>{g.photos.length} photos. <Link href="/photos" className="underline">All galleries</Link></p>
      </PageHero>
      <section className="container-page mt-10">
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {g.photos.map((src, i) => (
            <li key={src}>
              {/* eslint-disable-next-line @next/next/no-img-element -- photos stay on the old site's photo server */}
              <img src={src} alt={`${name}, photo ${i + 1}`} width={200} height={150} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-xl object-cover" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
