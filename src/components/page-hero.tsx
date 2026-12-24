import Image, { type StaticImageData } from "next/image";

// The top of every inner page. With a photo (the main pages): a large, full-width camp photo with
// the title, like the home page. Without one: a colored band.
// photoPosition picks which part of the photo stays in view when it is cropped (default: a bit above the middle).
export function PageHero({ eyebrow, title, photo, photoAlt, photoPosition = "center 30%", children }: { eyebrow: string; title: string; photo?: StaticImageData; photoAlt?: string; photoPosition?: string; children?: React.ReactNode }) {
  if (photo) {
    // Phones and tablets: the photo on top and the title below it, so no words cover faces.
    // Computers: the title on the left of the photo, with a gentle shade behind it only (Dec 24).
    return (
      <div className="relative overflow-hidden bg-navy-900 text-white lg:h-[34rem]">
        <div className="relative h-64 sm:h-96 lg:absolute lg:inset-0 lg:h-auto">
          <Image src={photo} alt={photoAlt ?? ""} fill priority sizes="100vw" placeholder="blur" className="object-cover" style={{ objectPosition: photoPosition }} />
          <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-navy-900/60 via-navy-900/25 via-30% to-transparent to-50% lg:block" />
        </div>
        <div className="container-page relative flex flex-col justify-end py-8 lg:h-full lg:pb-16 lg:pt-0">
          <p className="font-display text-sm font-bold uppercase tracking-widest text-sun-300 drop-shadow">{eyebrow}</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-extrabold leading-tight text-white drop-shadow sm:text-5xl lg:max-w-lg">{title}</h1>
          {children && <div className="mt-4 max-w-2xl text-lg font-semibold leading-relaxed text-white drop-shadow lg:max-w-md">{children}</div>}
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
