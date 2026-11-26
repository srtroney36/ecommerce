import type { Metadata } from "next";
import { InfoPageView } from "@/components/InfoPageViews";

export const metadata: Metadata = {
  title: "About Us — Open Commerce",
  description:
    "Learn about Open Commerce, our mission to simplify Facebook and social commerce for merchants in Bangladesh.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <InfoPageView slug="about" />;
}

