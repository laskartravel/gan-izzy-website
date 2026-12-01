import Image from "next/image";
import logo from "../../public/logo.png";

// The Camp Gan Izzy logo with the camp's name beside it, in a fun font.
export function Wordmark({ large = false, light = false }: { large?: boolean; light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image src={logo} alt="" priority className={large ? "h-24 w-auto" : "h-14 w-auto lg:h-20"} />
      <span className="flex flex-col leading-none">
        <span className={`font-fun font-bold ${large ? "text-3xl" : "text-xl sm:text-2xl lg:text-[1.7rem]"} ${light ? "text-white" : "text-sky-600"}`}>Gan Izzy Day Camp</span>
        <span className={`mt-1 font-fun font-semibold ${large ? "text-lg" : "text-sm lg:text-base"} ${light ? "text-sun-300" : "text-sun-500"}`}>of Bucks County, PA</span>
      </span>
    </span>
  );
}
