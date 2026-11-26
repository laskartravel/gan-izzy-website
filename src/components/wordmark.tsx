import Image from "next/image";
import logo from "../../public/logo.png";

// The Camp Gan Izzy logo with the camp's full name beside it.
export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3 leading-none">
      <Image src={logo} alt="" width={52} height={54} priority className="h-11 w-auto lg:h-14" />
      <span className="flex flex-col">
        <span className={`font-display text-xl font-extrabold lg:text-2xl ${light ? "text-white" : "text-navy-800"}`}>Gan Izzy</span>
        <span className={`text-[0.68rem] font-bold uppercase tracking-[0.18em] ${light ? "text-sky-100" : "text-sky-700"}`}>Day Camp · Bucks County</span>
      </span>
    </span>
  );
}
