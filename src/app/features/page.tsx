import type { Metadata } from "next";
import { SolutionsHubView } from "@/components/PageViews";
import { getBreadcrumbJsonLd } from "@/data/seo";

export const metadata: Metadata = {
  title: "Solutions for Facebook & Social Commerce — Open Commerce",
  description:
    "Explore Open Commerce solutions: Unified Inbox, Chat-to-Order Management, Courier & Delivery Tracking, Customer Retention, Human-in-the-Loop AI, and Growth Tools.",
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

