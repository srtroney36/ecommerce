import type { Metadata } from "next";
import { LegalView } from "@/components/PageViews";

export const metadata: Metadata = {
  title: "Privacy Policy — Open Commerce",
  description:
    "How Open Commerce protects merchant and customer data across Facebook Messenger, orders, and courier integrations.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalView type="privacy" />;
}

