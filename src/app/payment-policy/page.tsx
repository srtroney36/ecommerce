import type { Metadata } from "next";
import { InfoPageView } from "@/components/InfoPageViews";

export const metadata: Metadata = {
  title: "Payment & Refund Policy — Open Commerce",
  description:
    "Open Commerce subscription billing terms, supported BDT payment methods, cancellations, and refund policy.",
  alternates: { canonical: "/payment-policy" },
};

export default function PaymentPolicyPage() {
  return <InfoPageView slug="payment-policy" />;
}

