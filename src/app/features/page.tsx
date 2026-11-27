import type { Metadata } from "next";
import { FeaturesHubView } from "@/components/FeatureViews";
import { getBreadcrumbJsonLd } from "@/data/seo";

export const metadata: Metadata = {
  title: "Features for Facebook & Social Commerce Sellers — Open Commerce",
  description:
    "Unified inbox, chat-to-order, products & stock, courier & tracking, one-click printing, returns, customer groups, offers, storefront, Meta ads tracking, content planner and AI agent — each built from a real seller problem.",
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <FeaturesHubView />
    </>
  );
}
