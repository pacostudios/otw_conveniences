import { DaysLeft } from "@/components/days-left";
import { CARTON_DEAL, SEASONAL_SALE, formatPrice } from "@/data/catalog";

export function SalePriceCard({ className = "" }: { className?: string }) {
  const { name, endsOn, cartonPrice, usualCartonPrice } = SEASONAL_SALE;
  const dealPrice = cartonPrice * CARTON_DEAL.cartons - CARTON_DEAL.discount;

  return (
    <div className={`w-full max-w-[320px] rounded-2xl bg-white p-6 text-left font-sans text-stone-950 shadow-[0_20px_40px_rgb(60_10_0/0.3)] ${className}`}>
      <p className="flex items-baseline justify-between gap-4">
        <span className="text-brand text-[15px] font-semibold">{name}</span>
        <DaysLeft endsOn={endsOn} className="text-[13px] text-stone-600" />
      </p>

      <dl className="mt-5 grid grid-cols-2 divide-x divide-stone-200">
        <div className="pr-4">
          <dt className="text-[13px] text-stone-600">1 carton</dt>
          <dd className="mt-1 text-[32px] leading-tight font-semibold tracking-tight">
            {formatPrice(cartonPrice)}
          </dd>
          <dd className="mt-1 text-[13px] text-stone-600">Was {formatPrice(usualCartonPrice)}</dd>
        </div>
        <div className="pl-4">
          <dt className="text-[13px] text-stone-600">{CARTON_DEAL.cartons} cartons</dt>
          <dd className="mt-1 text-[32px] leading-tight font-semibold tracking-tight">
            {formatPrice(dealPrice)}
          </dd>
          <dd className="mt-1 text-[13px] text-stone-600">
            {formatPrice(dealPrice / CARTON_DEAL.cartons)} each
          </dd>
        </div>
      </dl>

      <p className="mt-5 border-t border-stone-200 pt-4 text-[13px] text-stone-700">
        10 packs per carton. Mix any brands.
      </p>
    </div>
  );
}
