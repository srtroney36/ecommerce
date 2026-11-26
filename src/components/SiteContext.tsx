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

interface SiteContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  modal: ModalState;
  openSignup: (planName?: string) => void;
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

  const openSignup = useCallback((planName?: string) => {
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
      openLogin,
      openInfo,
      closeModal,
    }),
    [lang, modal, openSignup, openLogin, openInfo, closeModal]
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

