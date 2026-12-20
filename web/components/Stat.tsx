"use client";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/data";
import { loadWidget } from "@/lib/reviews";

// Build-time value first (SITE), then the live number from the widget.
function useStats() {
  const [s, set] = useState({ rating: SITE.rating, count: SITE.reviews });
  useEffect(() => {
    loadWidget().then(w => w && set({ rating: String(w.gbpLocationSummary.rating), count: w.gbpLocationSummary.reviewsCount }));
  }, []);
  return s;
}
export const Rating = () => <>{useStats().rating}</>;
export const Count = () => <>{useStats().count}</>;
