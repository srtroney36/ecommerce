import type { Metadata } from "next";
import { InfoPageView } from "@/components/InfoPageViews";

export const metadata: Metadata = {
  title: "Blog & Insights — Open Commerce",
  description:
    "Guides and playbooks on scaling Facebook shops, automating courier orders, and improving social commerce conversions in Bangladesh.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <InfoPageView slug="blog" />;
}

