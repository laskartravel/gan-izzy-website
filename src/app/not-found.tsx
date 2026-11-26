import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-2 text-4xl font-extrabold">We couldn’t find that page</h1>
      <p className="mt-3 text-lg text-navy-700">It may have moved when we updated our website.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-sun">Go to the home page</Link>
        <Link href="/contact" className="btn-outline">Contact us</Link>
      </div>
    </section>
  );
}
