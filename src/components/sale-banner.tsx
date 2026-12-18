import Link from "next/link";
import { CARTON_DEAL, SEASONAL_SALE, formatPrice } from "@/data/catalog";

export function SaleBanner() {
  const { name, endsLabel, cartonPrice, usualCartonPrice } = SEASONAL_SALE;
  const dealPrice = cartonPrice * CARTON_DEAL.cartons - CARTON_DEAL.discount;

  return (
    <div className="rounded-xl bg-promo px-6 py-16 text-center font-sans">
      <p className="text-brand text-sm font-medium">{name}</p>
      <h3 className="mx-auto mt-3 max-w-md text-4xl leading-[1.25] font-semibold tracking-tight text-stone-950 sm:text-[44px]">
        {formatPrice(cartonPrice)} a carton. Two for {formatPrice(dealPrice)}.
      </h3>
      <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-stone-600">
        Usually {formatPrice(usualCartonPrice)}. Every imported brand, and you can mix them. Ends{" "}
        {endsLabel}.
      </p>
      <Link
        href="/imported-cigarettes#products"
        className="mt-8 inline-block rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
      >
        Shop cigarettes
      </Link>
    </div>
  );
}
