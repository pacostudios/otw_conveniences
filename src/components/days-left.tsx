"use client";

import { useSyncExternalStore } from "react";

const DAY_MS = 24 * 60 * 60 * 1000;

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 60 * 60 * 1000);
  return () => clearInterval(timer);
}

/** Counts down to the given day. Renders nothing on the server, so the page never shows a stale count. */
export function DaysLeft({ endsOn, className }: { endsOn: string; className?: string }) {
  const days = useSyncExternalStore(
    subscribe,
    () => {
      const [year, month, day] = endsOn.split("-").map(Number);
      const end = new Date(year, month - 1, day).getTime();
      const today = new Date(new Date().setHours(0, 0, 0, 0)).getTime();
      return Math.round((end - today) / DAY_MS);
    },
    () => null,
  );

  if (days === null || days < 0) return null;

  return (
    <span className={className}>
      {days === 0 ? "Last day" : `${days} ${days === 1 ? "day" : "days"} left`}
    </span>
  );
}
