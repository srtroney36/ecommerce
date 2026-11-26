import type { Metadata } from "next";
import { ResourcesHubView } from "@/components/PageViews";
import { getBreadcrumbJsonLd } from "@/data/seo";

export const metadata: Metadata = {
  title: "Help Center, Guides & Documentation — Open Commerce",
  description:
    "Browse Bangla and English setup guides for Open Commerce: getting started, Messenger inbox setup, products & stock, courier booking, AI setup, and storefront.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <ResourcesHubView />
    </>
  );
}

