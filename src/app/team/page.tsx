import type { Metadata } from "next";
import { InfoPageView } from "@/components/InfoPageViews";

export const metadata: Metadata = {
  title: "Our Team — Open Commerce",
  description:
    "Meet the product, engineering, and merchant success teams behind Open Commerce.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return <InfoPageView slug="team" />;
}

