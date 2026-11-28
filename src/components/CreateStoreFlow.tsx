"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ImagePlus,
  Loader2,
  Package,
  Plus,
  Sparkles,
  Store,
  Trash2,
  X,
} from "lucide-react";
import { useSite, type StorePlan } from "@/components/SiteContext";

/**
 * Full-screen "Create Store" onboarding.
 *   The page fades away → a lime dome (part of a giant circle) drops over the top of the
 *   screen → a store badge sits on its curved edge → one question at a time below it:
 *   0 business name · 1 logo (skippable) · 2 products (skippable) · 3 contact
 *   4 plan · 5 account · 6 ready
 * Front-end only for now: nothing is sent anywhere.
 */

const TOTAL_STEPS = 6; // steps before the "ready" screen
const EXIT_MS = 450;

const toBnDigits = (n: number) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

interface ProductDraft {
  id: number;
  name: string;
  price: string;
}

export function CreateStoreFlow() {
  const { lang, storeFlow, closeStoreFlow } = useSite();
  const bn = lang === "bn";
  const open = storeFlow.open;

  const [closing, setClosing] = useState(false);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);

  const [name, setName] = useState("");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [products, setProducts] = useState<ProductDraft[]>([]);
  const [draft, setDraft] = useState({ name: "", price: "" });
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [page, setPage] = useState("");
  const [plan, setPlan] = useState<StorePlan>("free");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [creating, setCreating] = useState(false);
  const fileId = useId();
  const nextId = useRef(1);

  // Fresh start every time the flow opens (plan preselected by the button that opened it)
  const [wasOpen, setWasOpen] = useState(false);
  if (open && !wasOpen) {
    setWasOpen(true);
    setStep(0);
    setDir(1);
    setPlan(storeFlow.plan ?? "free");
    setClosing(false);
    setCreating(false);
  }
  if (!open && wasOpen) setWasOpen(false);

  function requestClose() {
    setClosing(true);
    window.setTimeout(() => closeStoreFlow(), EXIT_MS);
  }

  // Lock page scroll and close on Escape
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => () => {
    if (logoUrl) URL.revokeObjectURL(logoUrl);
  }, [logoUrl]);

  if (!open) return null;

  const go = (to: number) => {
    setDir(to > step ? 1 : -1);
    setStep(to);
  };

  const phoneOk = /^(\+?88)?01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ""));
  const canNext =
    step === 0 ? name.trim().length > 1 : step === 3 ? phoneOk : step === 5 ? login.trim().length > 3 && password.length >= 6 : true;
  const skippable = step === 1 || step === 2;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canNext || creating) return;
    if (step === 3 && !login) setLogin(email || phone);
    if (step < TOTAL_STEPS - 1) return go(step + 1);
    // Create the account (UI only for now)
    setCreating(true);
    window.setTimeout(() => {
      setCreating(false);
      go(TOTAL_STEPS);
    }, 1600);
  };

  const addProduct = () => {
    if (!draft.name.trim()) return;
    setProducts((p) => [...p, { id: nextId.current++, name: draft.name.trim(), price: draft.price.trim() }]);
    setDraft({ name: "", price: "" });
  };

  const titles = bn
    ? ["আপনার ব্যবসার নাম কী?", "স্টোরের লোগো বা ছবি দিন", "প্রথম কয়েকটি পণ্য যোগ করুন", "কীভাবে যোগাযোগ করব?", "একটি প্ল্যান বেছে নিন", "অ্যাকাউন্ট তৈরি করুন", "আপনার স্টোর তৈরি!"]
    : ["What's your business called?", "Add a logo or store photo", "Add your first few products", "How can we reach you?", "Choose a plan", "Create your account", "Your store is ready!"];

  const plans: { key: StorePlan; name: string; price: string; note: string; popular?: boolean }[] = bn
    ? [
        { key: "free", name: "চিরকাল ফ্রি", price: "৳০", note: "অর্ডার ও কুরিয়ার দিয়ে শুরু" },
        { key: "starter", name: "স্টার্টার", price: "৳২,০০০/মাস", note: "১ মাস ফ্রি · ইনবক্স ও প্রিন্টিং" },
        { key: "growth", name: "গ্রোথ", price: "৳৫,০০০/মাস", note: "১ মাস ফ্রি · এআই, ওয়েবসাইট, অ্যাড", popular: true },
      ]
    : [
        { key: "free", name: "Forever Free", price: "৳0", note: "Start with orders & courier" },
        { key: "starter", name: "Starter", price: "৳2,000/mo", note: "1 month free · inbox & printing" },
        { key: "growth", name: "Growth", price: "৳5,000/mo", note: "1 month free · AI, website, ads", popular: true },
      ];

  const done = step === TOTAL_STEPS;
  const input =
    "rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-[16px] text-[#141414] outline-none transition-colors placeholder:text-black/35 focus:border-[#78D400] focus:ring-4 focus:ring-[#78D400]/20";

  let body: ReactNode = null;
  if (step === 0) {
    body = (
      <input
        autoFocus
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={bn ? "যেমন: লুমিয়ের বিউটি" : "e.g. Lumière Beauty"}
        aria-label={titles[0]}
        className={`${input} w-full text-center text-[18px] font-semibold`}
      />
    );
  } else if (step === 1) {
    body = (
      <label
        htmlFor={fileId}
        className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-black/15 bg-white px-6 py-8 text-center transition-colors hover:border-[#78D400]"
      >
        {logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoUrl} alt="" className="h-24 w-24 rounded-2xl object-cover" />
        ) : (
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#78D400]/15 text-[#3F7800]">
            <ImagePlus className="h-6 w-6" />
          </span>
        )}
        <span className="text-[15px] font-semibold text-[#141414]">
          {logoUrl ? (bn ? "অন্য ছবি বেছে নিন" : "Choose another image") : bn ? "ছবি আপলোড করুন" : "Upload an image"}
        </span>
        <span className="text-[13px] text-black/45">PNG · JPG · {bn ? "স্কয়ার হলে ভালো" : "square works best"}</span>
        <input
          id={fileId}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            setLogoUrl(URL.createObjectURL(f)); // the previous preview URL is revoked by the effect
          }}
        />
      </label>
    );
  } else if (step === 2) {
    body = (
      <div className="space-y-3">
        <div className="flex gap-2">
          <input
            autoFocus
            value={draft.name}
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addProduct();
              }
            }}
            placeholder={bn ? "পণ্যের নাম" : "Product name"}
            aria-label={bn ? "পণ্যের নাম" : "Product name"}
            className={`${input} min-w-0 flex-1`}
          />
          <input
            value={draft.price}
            inputMode="numeric"
            onChange={(e) => setDraft((d) => ({ ...d, price: e.target.value.replace(/[^\d০-৯]/g, "") }))}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addProduct();
              }
            }}
            placeholder="৳"
            aria-label={bn ? "দাম" : "Price"}
            className={`${input} w-24 shrink-0 sm:w-28`}
          />
          <button
            type="button"
            onClick={addProduct}
            aria-label={bn ? "পণ্য যোগ করুন" : "Add product"}
            className="flex w-14 shrink-0 cursor-pointer items-center justify-center rounded-2xl bg-[#141414] text-[#78D400] transition-colors hover:bg-[#2A2A2A]"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
        <ul className="space-y-2">
          {products.map((p) => (
            <li key={p.id} className="oc-flow-row flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_1px_2px_rgba(20,20,20,0.06)]">
              <Package className="h-4 w-4 shrink-0 text-[#3F7800]" />
              <span className="flex-1 truncate text-[15px] font-medium">{p.name}</span>
              {p.price && <span className="font-latin text-[14px] font-semibold text-[#3F7800]">৳{p.price}</span>}
              <button
                type="button"
                onClick={() => setProducts((all) => all.filter((x) => x.id !== p.id))}
                aria-label={bn ? "মুছুন" : "Remove"}
                className="cursor-pointer text-black/30 hover:text-[#F0503C]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
        {products.length === 0 && (
          <p className="text-center text-[13px] text-black/45">
            {bn ? "পরে ড্যাশবোর্ড থেকেও পণ্য যোগ করা যাবে।" : "You can also add products later from the dashboard."}
          </p>
        )}
      </div>
    );
  } else if (step === 3) {
    body = (
      <div className="space-y-3">
        <input autoFocus value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder={bn ? "মোবাইল নম্বর (01XXXXXXXXX)" : "Mobile number (01XXXXXXXXX)"} aria-label={bn ? "মোবাইল নম্বর" : "Mobile number"} className={`${input} w-full`} />
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder={bn ? "ইমেইল (ঐচ্ছিক)" : "Email (optional)"} aria-label={bn ? "ইমেইল" : "Email"} className={`${input} w-full`} />
        <input value={page} onChange={(e) => setPage(e.target.value)} placeholder={bn ? "ফেসবুক পেজের লিংক (ঐচ্ছিক)" : "Facebook page link (optional)"} aria-label={bn ? "ফেসবুক পেজ" : "Facebook page"} className={`${input} w-full`} />
        {phone && !phoneOk && <p className="text-[13px] text-[#C93A28]">{bn ? "সঠিক মোবাইল নম্বর দিন" : "Enter a valid mobile number"}</p>}
      </div>
    );
  } else if (step === 4) {
    body = (
      <div className="space-y-2.5" role="radiogroup" aria-label={titles[4]}>
        {plans.map((p) => {
          const selected = plan === p.key;
          return (
            <button
              key={p.key}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setPlan(p.key)}
              className={`flex w-full cursor-pointer items-center gap-4 rounded-2xl border-2 px-4 py-3.5 text-left transition-all ${
                selected ? "border-[#78D400] bg-[#F2FAE6] shadow-[0_8px_20px_-12px_rgba(77,145,0,0.5)]" : "border-black/[0.08] bg-white hover:border-black/20"
              }`}
            >
              <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${selected ? "border-[#78D400] bg-[#78D400]" : "border-black/20"}`}>
                {selected && <Check className="h-3 w-3 text-[#0B0D0A]" strokeWidth={3.5} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-[16px] font-bold text-[#141414]">
                  {p.name}
                  {p.popular && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#78D400] px-2 py-0.5 text-[10.5px] font-bold text-[#0B0D0A]">
                      <Sparkles className="h-3 w-3" /> {bn ? "জনপ্রিয়" : "Popular"}
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block text-[13px] text-black/50">{p.note}</span>
              </span>
              <span className="font-latin text-[15px] font-bold text-[#141414]">{p.price}</span>
            </button>
          );
        })}
      </div>
    );
  } else if (step === 5) {
    body = (
      <div className="space-y-3">
        <input autoFocus value={login} onChange={(e) => setLogin(e.target.value)} placeholder={bn ? "ইমেইল বা মোবাইল নম্বর" : "Email or mobile number"} aria-label={bn ? "ইমেইল বা মোবাইল" : "Email or mobile"} className={`${input} w-full`} />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder={bn ? "পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)" : "Password (at least 6 characters)"} aria-label={bn ? "পাসওয়ার্ড" : "Password"} className={`${input} w-full`} />
      </div>
    );
  }

  const nextLabel = creating
    ? bn
      ? "স্টোর তৈরি হচ্ছে…"
      : "Creating your store…"
    : step === TOTAL_STEPS - 1
      ? bn
        ? "স্টোর তৈরি করুন"
        : "Create Store"
      : bn
        ? "পরবর্তী"
        : "Next";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={bn ? "স্টোর তৈরি করুন" : "Create Store"}
      className={`fixed inset-0 z-[100] overflow-y-auto bg-[#FAF9F5] ${closing ? "oc-flow-out" : "oc-flow-in"}`}
    >
      {/* The lime dome — a slice of a giant circle whose curved edge sits at ~40% height */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[44svh] overflow-hidden">
        <div className="oc-dome absolute bottom-0 left-1/2 h-[220vw] w-[220vw] -translate-x-1/2 rounded-full bg-[#78D400]" />
      </div>

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-5 sm:px-8">
        <span className="flex items-center gap-2">
          <Image src="/images/brand/icon-dark.png" alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-lg" />
          <span className="font-latin text-[15px] font-bold text-[#0B0D0A]">Open Commerce</span>
        </span>
        <button
          type="button"
          onClick={requestClose}
          aria-label={bn ? "বন্ধ করুন" : "Close"}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#0B0D0A]/10 text-[#0B0D0A] transition-colors hover:bg-[#0B0D0A]/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Inside the dome: progress, question, live store name */}
      <div className="relative z-10 mx-auto flex h-[calc(44svh-64px)] max-w-2xl flex-col items-center justify-center px-6 pb-14 text-center">
        {!done && (
          <div className="mb-4 flex items-center gap-1.5" aria-label={bn ? `ধাপ ${step + 1} / ${TOTAL_STEPS}` : `Step ${step + 1} of ${TOTAL_STEPS}`}>
            {Array.from({ length: TOTAL_STEPS }, (_, i) => (
              <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === step ? "w-7 bg-[#0B0D0A]" : i < step ? "w-1.5 bg-[#0B0D0A]/70" : "w-1.5 bg-[#0B0D0A]/20"}`} />
            ))}
          </div>
        )}
        <h2 key={`t-${step}`} className={`text-[26px] leading-tight font-bold tracking-[-0.02em] text-[#0B0D0A] sm:text-[36px] ${dir === 1 ? "oc-step-next" : "oc-step-prev"}`}>
          {titles[step]}
        </h2>
        {name.trim() && step > 0 && (
          <p className="mt-2 text-[15px] font-semibold text-[#0B0D0A]/60">“{name.trim()}”</p>
        )}
      </div>

      {/* Store badge riding the dome's edge */}
      <div className="relative z-10 -mt-12 flex justify-center">
        <span className="oc-badge flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-[#141414] text-[#78D400] ring-[6px] ring-[#FAF9F5]">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt="" className="h-full w-full object-cover" />
          ) : done ? (
            <Check className="h-10 w-10" strokeWidth={3} />
          ) : (
            <Store className="h-10 w-10" />
          )}
        </span>
      </div>

      {/* Step body */}
      <div className="relative z-10 mx-auto w-full max-w-[480px] px-5 pt-8 pb-16">
        {done ? (
          <div className="oc-step-next text-center">
            <p className="text-[16px] text-black/60">
              {bn ? "আপনার স্টোর প্রস্তুত। চলুন বিক্রি শুরু করি!" : "Your store is set up. Let's start selling!"}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2 text-[13px] font-semibold">
              <span className="rounded-full bg-white px-3 py-1.5 shadow-[0_1px_2px_rgba(20,20,20,0.06)]">{plans.find((p) => p.key === plan)?.name}</span>
              <span className="rounded-full bg-white px-3 py-1.5 shadow-[0_1px_2px_rgba(20,20,20,0.06)]">
                {bn ? `${toBnDigits(products.length)}টি পণ্য` : `${products.length} products`}
              </span>
            </div>
            <button
              type="button"
              onClick={requestClose}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-8 py-4 text-[16px] font-bold text-white transition-colors hover:bg-[#2A2A2A]"
            >
              {bn ? "ড্যাশবোর্ডে যান" : "Go to dashboard"}
              <ArrowRight className="h-4 w-4 text-[#78D400]" />
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <div key={`b-${step}`} className={dir === 1 ? "oc-step-next" : "oc-step-prev"}>
              {body}
            </div>

            <div className="mt-7 flex items-center gap-3">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => go(step - 1)}
                  aria-label={bn ? "আগের ধাপ" : "Back"}
                  className="flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#141414] transition-colors hover:border-black/25"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
              )}
              <button
                type="submit"
                disabled={!canNext || creating}
                className="flex h-14 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#141414] text-[16px] font-bold text-white transition-all hover:bg-[#2A2A2A] disabled:cursor-not-allowed disabled:opacity-35"
              >
                {creating && <Loader2 className="h-5 w-5 animate-spin" />}
                {nextLabel}
                {!creating && <ArrowRight className="h-4 w-4 text-[#78D400]" />}
              </button>
            </div>
            {skippable && (
              <button
                type="button"
                onClick={() => go(step + 1)}
                className="mx-auto mt-4 block cursor-pointer text-[14px] font-semibold text-black/45 hover:text-[#141414]"
              >
                {bn ? "এখন না, পরে করব" : "Skip for now"}
              </button>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
