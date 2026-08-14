import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 sm:py-32">
      <p className="text-[11px] tracking-[0.28em] uppercase text-grey">404</p>
      <h1 className="mt-4 font-display text-4xl font-semibold uppercase">Page not found</h1>
      <p className="mt-4 text-sm text-grey">This circuit is not connected.</p>
      <Link
        href="/"
        className="mt-8 inline-flex bg-black px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase"
      >
        Back to home
      </Link>
    </div>
  );
}
