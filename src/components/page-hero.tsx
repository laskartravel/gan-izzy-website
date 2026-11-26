// The colored band at the top of every inner page.
export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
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
