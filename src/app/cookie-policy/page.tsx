import type { Metadata } from "next";
import { InfoPageView } from "@/components/InfoPageViews";

export const metadata: Metadata = {
  title: "Cookie & Data Policy — Open Commerce",
  description:
    "How Open Commerce uses essential cookies for language settings and workspace session security.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return <InfoPageView slug="cookie-policy" />;
}

