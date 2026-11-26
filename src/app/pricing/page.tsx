import type { Metadata } from "next";
import { PricingView } from "@/components/PageViews";
import { getBreadcrumbJsonLd } from "@/data/seo";

export const metadata: Metadata = {
  title: "Pricing & Plans — Open Commerce Bangladesh",
  description:
    "Simple, transparent subscription plans for Facebook sellers, growing social brands, and e-commerce teams in Bangladesh. Starter, Growth, and Business tiers.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PricingView />
    </>
  );
}

