"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import type { Lang } from "@/data/content";

export type ModalState =
  | { type: "none" }
  | { type: "signup"; planName?: string }
  | { type: "login" }
  | { type: "info"; title: string; body: string; bullets?: string[] };

interface ModalsProps {
  lang: Lang;
  modal: ModalState;
  onClose: () => void;
  onOpenSignup: (planName?: string) => void;
}

export function Modals({ lang, modal, onClose, onOpenSignup }: ModalsProps) {
  const [signupSubmitted, setSignupSubmitted] = useState(false);
  const [loginSubmitted, setLoginSubmitted] = useState(false);
  const bn = lang === "bn";

  useEffect(() => {
    if (modal.type === "none") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modal.type, onClose]);

  const handleClose = () => {
    setSignupSubmitted(false);
    setLoginSubmitted(false);
    onClose();
  };

  if (modal.type === "none") return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      {modal.type === "signup" && (
        <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-black/10 bg-white text-[#141414] shadow-2xl">
          <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
            <div>
              <h3 className="text-lg font-bold text-[#141414]">
                {bn ? "ওপেন কমার্সে শুরু করুন" : "Get started with Open Commerce"}
              </h3>
              <p className="mt-0.5 text-xs font-semibold text-[#3F7800]">
                {modal.planName
                  ? bn
                    ? `নির্বাচিত প্ল্যান: ${modal.planName} · শুরুতেই ওয়েবসাইটের দরকার নেই`
                    : `Selected plan: ${modal.planName} · No website needed to start`
                  : bn
                    ? "শুরুতেই ওয়েবসাইটের দরকার নেই"
                    : "No website needed to start"}
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label={bn ? "বন্ধ করুন" : "Close"}
              className="rounded-lg p-1.5 text-black/50 transition-colors hover:bg-black/[0.06] hover:text-[#141414] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {signupSubmitted ? (
            <div className="space-y-4 p-7 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#78D400]/20 text-[#3F7800]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h4 className="text-xl font-bold text-[#141414]">
                {bn
                  ? "ধন্যবাদ! আপনার তথ্য গ্রহণ করা হয়েছে।"
                  : "Thank you! We received your request."}
              </h4>
              <p className="text-sm leading-relaxed text-[#575C54]">
                {bn
                  ? "আমাদের টিম দ্রুত আপনার সঙ্গে যোগাযোগ করে ফেসবুক পেজ কানেক্ট করা এবং প্রথম অর্ডার তৈরির ধাপে সাহায্য করবে।"
                  : "Our team will reach out shortly to help connect your Facebook Page and set up your first order workflow."}
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full bg-[#78D400] px-7 py-2.5 text-sm font-bold text-[#0B0D0A] transition-colors hover:bg-[#69BE00] cursor-pointer"
              >
                {bn ? "ঠিক আছে" : "Done"}
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSignupSubmitted(true);
              }}
              className="space-y-4 p-6"
            >
              <div className="flex items-center justify-between rounded-xl border border-black/[0.08] bg-[#FAF9F5] px-3.5 py-2.5 text-xs font-medium text-[#575C54]">
                <span className="font-bold text-[#3F7800]">
                  {bn ? "১. আপনার তথ্য" : "1. Your details"}
                </span>
                <span>→</span>
                <span>{bn ? "২. পেজ কানেক্ট" : "2. Connect page"}</span>
                <span>→</span>
                <span>{bn ? "৩. প্রথম অর্ডার" : "3. First order"}</span>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                  {bn ? "আপনার নাম" : "Your name"}
                </label>
                <input
                  type="text"
                  required
                  placeholder={bn ? "যেমন: তানভীর আহমেদ" : "e.g., Tanvir Ahmed"}
                  className="w-full rounded-xl border border-black/15 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-black/40 focus:border-[#4D9100] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                  {bn
                    ? "আপনার ফেসবুক পেজ বা ব্যবসার নাম"
                    : "Your Facebook Page or business name"}
                </label>
                <input
                  type="text"
                  required
                  placeholder={bn ? "যেমন: লুমিয়ের বিউটি" : "e.g., Lumière Beauty"}
                  className="w-full rounded-xl border border-black/15 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-black/40 focus:border-[#4D9100] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                    {bn ? "মোবাইল নম্বর" : "Phone number"}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder={bn ? "০১XXXXXXXXX" : "01XXXXXXXXX"}
                    className="w-full rounded-xl border border-black/15 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-black/40 focus:border-[#4D9100] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                    {bn ? "ইমেইল" : "Email"}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@business.com"
                    className="w-full rounded-xl border border-black/15 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-black/40 focus:border-[#4D9100] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                  {bn
                    ? "কোন সমস্যাটি আগে সমাধান করতে চান? (ঐচ্ছিক)"
                    : "What would you like to solve first? (Optional)"}
                </label>
                <select className="w-full rounded-xl border border-black/15 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#4D9100] focus:bg-white focus:outline-none">
                  <option value="inbox">
                    {bn
                      ? "ইনবক্সের মেসেজ ও ফলোআপ সামলানো"
                      : "Managing inbox messages & follow-ups"}
                  </option>
                  <option value="orders">
                    {bn
                      ? "চ্যাট থেকে অর্ডার ও কুরিয়ার এন্ট্রি"
                      : "Chat-to-order & courier booking"}
                  </option>
                  <option value="retention">
                    {bn
                      ? "পুরোনো কাস্টমার ও অর্ডার হিস্ট্রি"
                      : "Customer history & repeat sales"}
                  </option>
                  <option value="ai">
                    {bn
                      ? "এআই দিয়ে মেসেজ ও অর্ডার সহায়তা"
                      : "AI reply & order assistance"}
                  </option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#78D400] py-3 text-sm font-bold text-[#0B0D0A] transition-colors hover:bg-[#69BE00] cursor-pointer"
              >
                {bn ? "অ্যাকাউন্টের অনুরোধ পাঠান" : "Request Early Access"}
              </button>
            </form>
          )}
        </div>
      )}

      {modal.type === "login" && (
        <div className="w-full max-w-md overflow-hidden rounded-2xl border border-black/10 bg-white p-6 text-[#141414] shadow-2xl">
          <div className="flex items-start justify-between">
            <BrandLogo compact theme="light" />
            <button
              type="button"
              onClick={handleClose}
              aria-label={bn ? "বন্ধ করুন" : "Close"}
              className="rounded-lg p-1.5 text-black/50 hover:bg-black/[0.06] hover:text-[#141414] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5">
            <h3 className="text-xl font-bold text-[#141414]">
              {bn ? "আবার স্বাগতম" : "Welcome back"}
            </h3>
            <p className="mt-1 text-xs text-[#575C54]">
              {bn ? "আপনার শপ পরিচালনা করতে লগইন করুন।" : "Log in to manage your shops."}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setLoginSubmitted(true);
            }}
            className="mt-5 space-y-4"
          >
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                {bn ? "ইমেইল" : "Email"}
              </label>
              <input
                type="email"
                required
                placeholder="you@shop.com"
                className="w-full rounded-xl border border-black/15 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-black/40 focus:border-[#4D9100] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                {bn ? "পাসওয়ার্ড" : "Password"}
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full rounded-xl border border-black/15 bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-black/40 focus:border-[#4D9100] focus:bg-white focus:outline-none"
              />
            </div>

            {loginSubmitted && (
              <div className="rounded-xl border border-[#78D400]/50 bg-[#F2FAE6] p-3 text-xs text-[#2E5900]">
                {bn ? (
                  <>
                    এটি প্রমোশনাল ওয়েবসাইট প্রিভিউ। লঞ্চের পর এটি সরাসরি আপনার ভেরিফায়েড{" "}
                    <span className="font-latin font-semibold">/login</span> রাউটে যুক্ত
                    হবে।
                  </>
                ) : (
                  <>
                    This is the marketing site preview. At launch this connects directly
                    to your verified <span className="font-latin font-semibold">/login</span>{" "}
                    route.
                  </>
                )}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-[#78D400] py-3 text-sm font-bold text-[#0B0D0A] transition-colors hover:bg-[#69BE00] cursor-pointer"
            >
              {bn ? "লগইন করুন" : "Log in"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-[#575C54]">
            {bn ? "এখনো অ্যাকাউন্ট নেই? " : "Don't have an account yet? "}
            <button
              type="button"
              onClick={() => {
                handleClose();
                onOpenSignup();
              }}
              className="font-bold text-[#3F7800] hover:underline cursor-pointer"
            >
              {bn ? "স্টোর তৈরি করুন" : "Create Store"}
            </button>
          </p>
        </div>
      )}

      {modal.type === "info" && (
        <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-black/10 bg-white text-[#141414] shadow-2xl">
          <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
            <h3 className="text-lg font-bold text-[#141414]">{modal.title}</h3>
            <button
              type="button"
              onClick={handleClose}
              aria-label={bn ? "বন্ধ করুন" : "Close"}
              className="rounded-lg p-1.5 text-black/50 hover:bg-black/[0.06] hover:text-[#141414] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="space-y-4 p-6 text-sm leading-relaxed text-[#575C54]">
            <p>{modal.body}</p>
            {modal.bullets && (
              <ul className="space-y-2 rounded-xl border border-black/[0.08] bg-[#FAF9F5] p-4 text-xs text-[#575C54]">
                {modal.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4D9100]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="flex justify-end border-t border-black/10 px-6 py-3.5">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-full border border-black/15 px-5 py-2 text-xs font-semibold text-[#141414] hover:bg-black/[0.05] cursor-pointer"
            >
              {bn ? "বন্ধ করুন" : "Close"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
