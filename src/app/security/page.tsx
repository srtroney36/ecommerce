import type { Metadata } from "next";
import { InfoPageView } from "@/components/InfoPageViews";

export const metadata: Metadata = {
  title: "Security & Compliance — Open Commerce",
  description:
    "Security practices, HTTPS/TLS encryption, access controls, and official API compliance at Open Commerce.",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  return <InfoPageView slug="security" />;
}

