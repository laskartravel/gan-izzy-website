import Image from "next/image";
import type { Photo } from "@/data/photos";

// A camp photo shown as a printed snapshot with a white border, slightly tilted.
export function Snapshot({ photo, tilt = 0, className = "" }: { photo: Photo; tilt?: number; className?: string }) {
  return (
    <figure className={`rounded-md bg-white p-2 pb-3 shadow-[0_10px_25px_rgba(10,31,56,0.18)] ${className}`} style={{ rotate: `${tilt}deg` }}>
      <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(min-width: 1024px) 320px, 50vw" className="h-auto w-full rounded-sm object-cover" />
    </figure>
  );
}
