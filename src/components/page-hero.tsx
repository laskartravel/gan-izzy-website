import Image, { type StaticImageData } from "next/image";

// The top of every inner page. With a photo (the main pages): a large, full-width camp photo with
// the title on top, like the home page. Without one: a colored band.
// photoPosition picks which part of the photo stays in view on wide screens (default: a bit above the middle).
export function PageHero({ eyebrow, title, photo, photoAlt, photoPosition = "center 30%", children }: { eyebrow: string; title: string; photo?: StaticImageData; photoAlt?: string; photoPosition?: string; children?: React.ReactNode }) {
  if (photo) {
    return (
      <div className="relative h-[26rem] overflow-hidden bg-navy-900 text-white sm:h-[30rem] lg:h-[34rem]">
        <Image src={photo} alt={photoAlt ?? ""} fill priority sizes="100vw" placeholder="blur" className="object-cover" style={{ objectPosition: photoPosition }} />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy-900/45 via-navy-900/10 to-transparent" />
        <div className="container-page relative flex h-full flex-col justify-end pb-12 sm:pb-16">
          <p className="font-display text-sm font-bold uppercase tracking-widest text-sun-300 drop-shadow">{eyebrow}</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-extrabold leading-tight text-white drop-shadow sm:text-5xl lg:text-6xl">{title}</h1>
          {children && <div className="mt-4 max-w-2xl text-xl font-semibold leading-relaxed text-white drop-shadow">{children}</div>}
        </div>
      </div>
    );
  }
  return (
    <div className="relative overflow-hidden bg-sky-500 text-white">
      <div aria-hidden className="absolute -right-24 -top-24 h-48 w-48 sm:h-72 sm:w-72 rounded-full bg-sun-400/90" />
      <div aria-hidden className="absolute -bottom-10 right-40 h-28 w-28 rounded-full bg-sky-300/50" />
      <div className="container-page relative py-14 sm:py-20">
        <p className="font-display text-sm font-bold uppercase tracking-widest text-sky-100">{eyebrow}</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-xl font-semibold leading-relaxed text-white">{children}</div>}
      </div>
    </div>
  );
}
