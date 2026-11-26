import type { Metadata } from "next";
import { InfoPageView } from "@/components/InfoPageViews";

export const metadata: Metadata = {
  title: "Licensing — Open Commerce",
  description:
    "Software licensing, merchant data ownership, and brand usage terms for Open Commerce.",
  alternates: { canonical: "/licensing" },
};

export default function LicensingPage() {
  return <InfoPageView slug="licensing" />;
}

