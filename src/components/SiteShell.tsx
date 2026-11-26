"use client";

import { SiteProvider, useSite } from "@/components/SiteContext";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Modals } from "@/components/Modals";

function ShellInner({ children }: { children: React.ReactNode }) {
  const { lang, modal, closeModal, openSignup } = useSite();

  return (
    <div className="flex min-h-screen flex-col">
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

      <Footer />

      <Modals
        lang={lang}
        modal={modal}
        onClose={closeModal}
        onOpenSignup={openSignup}
      />
    </div>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <SiteProvider>
      <ShellInner>{children}</ShellInner>
    </SiteProvider>
  );
}

