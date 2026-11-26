import type { Metadata } from "next";
import { InfoPageView } from "@/components/InfoPageViews";

export const metadata: Metadata = {
  title: "Contact Us — Open Commerce",
  description:
    "Contact Open Commerce for onboarding support, live demos, courier integrations, and partnerships in Bangladesh.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <InfoPageView slug="contact" />;
}

