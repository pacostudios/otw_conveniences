import Link from "next/link";

export function PromoBar() {
  return (
    <aside
      aria-label="Current promotion"
      className="bg-promo font-mono text-[10px] tracking-[0.12em] text-stone-700 uppercase"
    >
      <div className="mx-auto flex min-h-[38px] max-w-[1600px] items-center justify-between gap-6 px-4 py-2 sm:px-6 2xl:px-0">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="border border-stone-300 bg-white px-2 py-0.5 text-[9px] font-bold text-stone-900">
            Christmas • Until 25 Dec
          </span>
          <span>
            Cigarettes are <strong className="text-stone-950">$100 a carton</strong>, or{" "}
            <strong className="text-stone-950">2 for $190</strong>
          </span>
        </p>
        <Link
          href="/imported-cigarettes#products"
          className="shrink-0 font-bold text-stone-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
        >
          Shop &gt;
        </Link>
      </div>
    </aside>
  );
}
