// The camp's name set in type. A placeholder until the camp sends its official logo file
// (the old site's logo was part of its page design and couldn't be saved on its own).
export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2 leading-none">
      <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-sun-400 font-display text-lg font-extrabold text-navy-900 lg:h-12 lg:w-12 lg:text-xl">
        GI
      </span>
      <span className="flex flex-col">
        <span className={`font-display text-xl font-extrabold lg:text-2xl ${light ? "text-white" : "text-navy-900"}`}>Gan Izzy</span>
        <span className={`text-[0.68rem] font-bold uppercase tracking-[0.18em] ${light ? "text-sky-100" : "text-sky-700"}`}>Day Camp · Bucks County</span>
      </span>
    </span>
  );
}
