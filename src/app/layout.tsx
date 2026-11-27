import type { Metadata } from "next";
import { Hind_Siliguri, Inter } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";
import { SITE_URL, getOrganizationJsonLd } from "@/data/seo";

/* Bangla: Hind Siliguri — open counters, clear matras, very readable at UI sizes.
   English: Helvetica (system) with Inter as the fallback where Helvetica is absent. */
const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Open Commerce — মেসেজ থেকে ডেলিভারি, সব এক জায়গায়",
    template: "%s",
  },
  description:
    "আপনার ফেসবুক ও সোশ্যাল মিডিয়া ব্যবসার মেসেজ, পণ্য, অর্ডার, কুরিয়ার আর ফলোআপ—সব সামলান একটি প্ল্যাটফর্ম থেকে। শুরুতেই ওয়েবসাইটের দরকার নেই।",
  keywords: [
    "Open Commerce",
    "f-commerce software Bangladesh",
    "Facebook order management Bangladesh",
    "Messenger inbox automation",
    "Steadfast courier automation",
    "ফেসবুক ব্যবসা ম্যানেজমেন্ট",
    "অর্ডার ম্যানেজমেন্ট সফটওয়্যার",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      {
        url: "/images/brand/icon-dark.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/brand/icon-light.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/images/brand/icon-dark.png",
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    siteName: "Open Commerce",
    title: "Open Commerce — মেসেজ থেকে ডেলিভারি, সব এক জায়গায়",
    description:
      "ফেসবুক, ওয়েবসাইট আর কুরিয়ার — সব ব্যবসা এক জায়গায়। শুরুতেই ওয়েবসাইটের দরকার নেই।",
    images: [
      {
        url: "/images/brand/logo-dark-bg.png",
        width: 1024,
        height: 406,
        alt: "Open Commerce",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Commerce — Every order, every channel, one calm place.",
    description:
      "Unified Facebook inbox, chat-to-order management, courier booking, and human-in-the-loop AI for Bangladesh's social commerce.",
    images: ["/images/brand/logo-dark-bg.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = getOrganizationJsonLd();

  return (
    <html
      lang="bn"
      /* Keep smooth scrolling for in-page anchors, but let route changes jump to the top instantly */
      data-scroll-behavior="smooth"
      className={`${hindSiliguri.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FAF9F5] text-[#141414] font-sans antialiased selection:bg-[#78D400] selection:text-[#0B0D0A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
