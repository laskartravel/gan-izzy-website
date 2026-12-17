import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlbumGrid } from "@/components/album-grid";
import { PageHero } from "@/components/page-hero";
import { findGallery, fullSize, galleries, galleryName, thumbnail } from "@/data/galleries";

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
        <AlbumGrid thumbnails={g.photos.map((src) => thumbnail(g, src))} large={g.googleAlbums.length ? g.photos.map(fullSize) : null} name={name} />
      </section>
    </>
  );
}
