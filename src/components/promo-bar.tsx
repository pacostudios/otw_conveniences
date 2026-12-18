import Link from "next/link";
import { CARTON_DEAL, SEASONAL_SALE, formatPrice } from "@/data/catalog";

export function PromoBar() {
  const { cartonPrice } = SEASONAL_SALE;
  const dealPrice = cartonPrice * CARTON_DEAL.cartons - CARTON_DEAL.discount;

  return (
    <aside aria-label="Current promotion" className="bg-promo font-sans text-stone-900">
      <p className="mx-auto max-w-[1600px] px-4 py-3 text-center text-sm sm:px-6">
        Cigarettes are {formatPrice(cartonPrice)} a carton, or {CARTON_DEAL.cartons} for{" "}
        {formatPrice(dealPrice)}.{" "}
        <Link
          href="/imported-cigarettes#products"
          className="text-brand whitespace-nowrap hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
        >
          Shop <span aria-hidden="true">›</span>
        </Link>
      </p>
    </aside>
  );
}
