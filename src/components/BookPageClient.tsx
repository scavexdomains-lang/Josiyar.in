"use client";

import { useSearchParams } from "next/navigation";
import { BookingWizard } from "./BookingWizard";

export function BookPageClient() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") || "";

  return <BookingWizard key={serviceParam} defaultCategory={serviceParam} />;
}
