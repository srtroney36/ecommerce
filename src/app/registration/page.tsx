import type { Metadata } from "next";
import { InfoPageView } from "@/components/InfoPageViews";

export const metadata: Metadata = {
  title: "Company Registration & Trade Details — Open Commerce",
  description:
    "Official company registration, trade license, and compliance verification details for Open Commerce.",
  alternates: { canonical: "/registration" },
};

export default function RegistrationPage() {
  return <InfoPageView slug="registration" />;
}

