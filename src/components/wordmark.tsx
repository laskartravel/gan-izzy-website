import Image from "next/image";
import logo from "../../public/logo.png";

// The Camp Gan Izzy logo (it already says the camp's name).
export function Wordmark({ large = false }: { large?: boolean }) {
  return <Image src={logo} alt="Camp Gan Izzy" priority className={large ? "h-28 w-auto" : "h-14 w-auto lg:h-20"} />;
}
