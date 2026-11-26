"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Globe,
  PlayCircle,
  ShoppingCart,
  Truck,
} from "lucide-react";
import type { Lang } from "@/data/content";

interface HeroAndShowcaseProps {
  lang: Lang;
  onOpenSignup: () => void;
}

export function HeroAndShowcase({ lang, onOpenSignup }: HeroAndShowcaseProps) {
  const bn = lang === "bn";

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-64px)] w-full items-center justify-center overflow-hidden bg-[#141414]"
    >
      <div className="w-full px-5 py-12 sm:px-8 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-4xl space-y-7 text-center">
          {/* Channel App Icons (Official Brand Colors) | Commerce Engine Icons */}
          <div
            className="inline-flex items-center gap-4 rounded-full border border-white/12 bg-[#1D1D1D] px-5 py-2.5"
            aria-label={
              bn
                ? "ইনস্টাগ্রাম, মেসেঞ্জার, ফেসবুক, হোয়াটসঅ্যাপ ও ওয়েবসাইট থেকে কার্ট, কুরিয়ার ও এআই এজেন্ট"
                : "Instagram, Messenger, Facebook, WhatsApp & Website to Cart, Courier & AI Agent"
            }
          >
            {/* Official Color App Icons: Instagram, Messenger, Facebook, WhatsApp, Website */}
            <div className="flex items-center gap-2.5">
              {/* Instagram */}
              <span title="Instagram" className="inline-flex items-center justify-center">
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <defs>
                    <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
                      <stop offset="0%" stopColor="#fdf497" />
                      <stop offset="5%" stopColor="#fdf497" />
                      <stop offset="45%" stopColor="#fd5949" />
                      <stop offset="60%" stopColor="#d6249f" />
                      <stop offset="90%" stopColor="#285AEB" />
                    </radialGradient>
                  </defs>
                  <rect width="24" height="24" rx="6" fill="url(#igGrad)" />
                  <rect
                    x="5.5"
                    y="5.5"
                    width="13"
                    height="13"
                    rx="4"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.7"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3.2"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.7"
                  />
                  <circle cx="15.8" cy="8.2" r="1" fill="#FFFFFF" />
                </svg>
              </span>

              {/* Messenger */}
              <span title="Messenger" className="inline-flex items-center justify-center">
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <defs>
                    <linearGradient id="msgGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#0099FF" />
                      <stop offset="60%" stopColor="#A033FF" />
                      <stop offset="100%" stopColor="#FF5280" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78c.02.57.61.94 1.13.71l1.98-.87c.17-.08.36-.09.54-.04.91.25 1.88.38 2.89.38 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2z"
                    fill="url(#msgGrad)"
                  />
                  <path
                    d="M6.4 14.4l2.93-4.65c.47-.74 1.47-.92 2.17-.4l2.33 1.75c.21.16.51.16.72 0l3.15-2.39c.42-.32.97.18.69.63l-2.93 4.65c-.47.74-1.47.92-2.17.4l-2.33-1.75a.6.6 0 0 0-.72 0l-3.15 2.39c-.42.32-.97-.18-.69-.63z"
                    fill="#FFFFFF"
                  />
                </svg>
              </span>

              {/* Facebook */}
              <span title="Facebook" className="inline-flex items-center justify-center">
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
                  <path
                    d="M15.4 15.1l.45-2.9h-2.78v-1.88c0-.79.39-1.56 1.63-1.56h1.26V6.29s-1.14-.2-2.24-.2c-2.29 0-3.78 1.39-3.78 3.9v2.21H7.4v2.9h2.54v7.02a10.2 10.2 0 0 0 3.13 0V15.1h2.33z"
                    fill="#FFFFFF"
                  />
                </svg>
              </span>

              {/* WhatsApp */}
              <span title="WhatsApp" className="inline-flex items-center justify-center">
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.74 4.86-1.27A10 10 0 1 0 12 2z"
                    fill="#25D366"
                  />
                  <path
                    d="M16.95 14.37c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.12-.17.25-.65.81-.79.98-.15.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.24-.75-.67-1.25-1.49-1.4-1.74-.15-.25-.02-.38.11-.51.11-.11.25-.29.38-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.57-1.36-.78-1.87-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.42 1.03 2.59c.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.59.21-1.09.15-1.19-.07-.11-.23-.17-.48-.3z"
                    fill="#FFFFFF"
                  />
                </svg>
              </span>

              {/* Website */}
              <span
                title={bn ? "ওয়েবসাইট" : "Website"}
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0EA5E9] text-white"
              >
                <Globe className="h-3.5 w-3.5" strokeWidth={2.2} />
              </span>
            </div>

            {/* Straight Vertical Divider */}
            <span className="h-4 w-[1.5px] bg-white/20" aria-hidden="true" />

            {/* Commerce Engine: Cart, Courier, AI Agent */}
            <div className="flex items-center gap-3 text-[#78D400]">
              <span title={bn ? "অর্ডার ও কার্ট" : "Cart & Orders"}>
                <ShoppingCart className="h-[18px] w-[18px]" />
              </span>
              <span title={bn ? "কুরিয়ার" : "Courier"}>
                <Truck className="h-[18px] w-[18px]" />
              </span>
              <span title={bn ? "এআই এজেন্ট" : "AI Agent"}>
                <Bot className="h-[18px] w-[18px]" />
              </span>
            </div>
          </div>

          <h1 className="text-[40px] leading-[1.14] font-extrabold tracking-tight text-white sm:text-[56px] lg:text-[68px]">
            {bn ? (
              <>
                মেসেজ থেকে ডেলিভারি,
                <span className="mt-1.5 block text-[#78D400]">সব এক জায়গায়।</span>
              </>
            ) : (
              <>
                Every order, every channel,
                <span className="mt-1.5 block text-[#78D400]">one calm place.</span>
              </>
            )}
          </h1>

          <div className="flex flex-col items-center justify-center gap-3.5 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={onOpenSignup}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#78D400] px-8 py-3.5 text-base font-bold text-[#0B0D0A] transition-colors hover:bg-[#86E600] cursor-pointer sm:w-auto"
            >
              <span>{bn ? "শুরু করুন" : "Get started"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/how-it-works"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.08] sm:w-auto"
            >
              <PlayCircle className="h-5 w-5 text-[#78D400]" />
              <span>{bn ? "কীভাবে কাজ করে" : "See how it works"}</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 pt-3 text-xs text-[#A8AEA5] sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#78D400]" />
              {bn ? "ওয়েবসাইট ছাড়াই শুরু করুন" : "Start without a website"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#78D400]" />
              {bn ? "চ্যাট থেকেই অর্ডার ও কুরিয়ার" : "Chat-to-order & courier"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#78D400]" />
              {bn ? "ছোট পেজ থেকে বড় টিমের জন্য" : "Solo shops to growing teams"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
