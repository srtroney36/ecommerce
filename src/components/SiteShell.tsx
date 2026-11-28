"use client";

import { SiteProvider, useSite } from "@/components/SiteContext";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Modals } from "@/components/Modals";
import { CreateStoreFlow } from "@/components/CreateStoreFlow";
import { HeroAndShowcase } from "@/components/HeroAndShowcase";
import { usePathname } from "next/navigation";

function ShellInner({ children }: { children: React.ReactNode }) {
  const { lang, modal, closeModal, openSignup, storeFlow } = useSite();
  const pathname = usePathname();

  return (
    <>
    {/* The whole page fades away while the Create Store flow is open */}
    <div
      className={`flex min-h-screen flex-col transition-opacity duration-500 ${storeFlow.open ? "pointer-events-none opacity-0" : "opacity-100"}`}
      aria-hidden={storeFlow.open || undefined}
    >
      <ScrollProgressBar lang={lang} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#78D400] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0B0D0A]"
      >
        {lang === "bn" ? "মূল অংশে যান" : "Skip to main content"}
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Closing hero on every page — the live console is skipped on How it works,
          which already opens with it */}
      <HeroAndShowcase
        lang={lang}
        onOpenSignup={() => openSignup()}
        showConsole={pathname !== "/how-it-works"}
      />

      <Footer />

      <Modals
        lang={lang}
        modal={modal}
        onClose={closeModal}
        onOpenSignup={openSignup}
      />
    </div>

    <CreateStoreFlow />
    </>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <SiteProvider>
      <ShellInner>{children}</ShellInner>
    </SiteProvider>
  );
}

