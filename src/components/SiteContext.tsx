"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Lang } from "@/data/content";
import type { ModalState } from "@/components/Modals";

export type StorePlan = "free" | "starter" | "growth";

export interface StoreFlowState {
  open: boolean;
  plan?: StorePlan;
}

interface SiteContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  modal: ModalState;
  /** Opens the full-screen "Create Store" flow (optionally with a plan preselected). */
  openSignup: (planName?: string) => void;
  /** Business / Custom plan application (the classic form modal). */
  openApply: (planName?: string) => void;
  storeFlow: StoreFlowState;
  closeStoreFlow: () => void;
  openLogin: () => void;
  openInfo: (title: string, body: string, bullets?: string[]) => void;
  closeModal: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("bn");
  const [modal, setModal] = useState<ModalState>({ type: "none" });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const [storeFlow, setStoreFlow] = useState<StoreFlowState>({ open: false });

  const openSignup = useCallback((planName?: string) => {
    const p = (planName ?? "").toLowerCase();
    const plan: StorePlan | undefined =
      p.includes("গ্রোথ") || p.includes("growth")
        ? "growth"
        : p.includes("স্টার্টার") || p.includes("starter")
          ? "starter"
          : p.includes("ফ্রি") || p.includes("free")
            ? "free"
            : undefined;
    setModal({ type: "none" });
    setStoreFlow({ open: true, plan });
  }, []);

  const closeStoreFlow = useCallback(() => {
    setStoreFlow((s) => ({ ...s, open: false }));
  }, []);

  const openApply = useCallback((planName?: string) => {
    setModal({ type: "signup", planName });
  }, []);

  const openLogin = useCallback(() => {
    setModal({ type: "login" });
  }, []);

  const openInfo = useCallback(
    (title: string, body: string, bullets?: string[]) => {
      setModal({ type: "info", title, body, bullets });
    },
    []
  );

  const closeModal = useCallback(() => {
    setModal({ type: "none" });
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      modal,
      openSignup,
      openApply,
      storeFlow,
      closeStoreFlow,
      openLogin,
      openInfo,
      closeModal,
    }),
    [lang, modal, openSignup, openApply, storeFlow, closeStoreFlow, openLogin, openInfo, closeModal]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used inside SiteProvider");
  }
  return ctx;
}

