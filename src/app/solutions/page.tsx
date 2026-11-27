import type { Metadata } from "next";
import { SolutionsHubView } from "@/components/SolutionViews";
import { getBreadcrumbJsonLd } from "@/data/seo";

export const metadata: Metadata = {
  title: "Solutions: Printing, Meta Ads Setup, E-commerce Website, Inventory & POS — Open Commerce",
  description:
    "Packaged solutions on the Open Commerce platform: one-click packing slip printing with printer, advanced Meta ads setup, e-commerce websites, custom builds, inventory management and POS outlet sync.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <SolutionsHubView />
    </>
  );
}
