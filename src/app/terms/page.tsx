import type { Metadata } from "next";
import { LegalView } from "@/components/PageViews";

export const metadata: Metadata = {
  title: "Terms of Service — Open Commerce",
  description:
    "Terms and conditions for using Open Commerce's social-commerce management platform in Bangladesh.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalView type="terms" />;
}

