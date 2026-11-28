"use client";

import Image from "next/image";
import {
  Bot,
  ChartColumn,
  Globe,
  Inbox,
  LayoutDashboard,
  MoreHorizontal,
  Package,
  Search,
  Settings,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

/**
 * Placeholder of the Open Commerce app's left sidebar for the website's workspace mock-up.
 * Mirrors the real app's structure (logo, workspace, search, nav, settings, user) — swap in
 * the real UI later.
 */
export type SidebarItemKey = "dashboard" | "inbox" | "orders" | "products" | "website" | "ai" | "reports";

export function WorkspaceSidebar({
  bn,
  dim = false,
  active = "inbox",
}: {
  bn: boolean;
  dim?: boolean;
  /** Which menu item is highlighted. */
  active?: SidebarItemKey;
}) {
  const items: { key: SidebarItemKey; icon: LucideIcon; label: string; badge?: string }[] = [
    { key: "dashboard", icon: LayoutDashboard, label: bn ? "ড্যাশবোর্ড" : "Dashboard" },
    { key: "inbox", icon: Inbox, label: bn ? "ইনবক্স" : "Inbox", badge: "24" },
    { key: "orders", icon: ShoppingBag, label: bn ? "অর্ডার" : "Orders", badge: "8" },
    { key: "products", icon: Package, label: bn ? "পণ্য" : "Products" },
    { key: "website", icon: Globe, label: bn ? "ওয়েবসাইট" : "Website" },
    { key: "ai", icon: Bot, label: bn ? "এআই এজেন্ট" : "AI Agent" },
    { key: "reports", icon: ChartColumn, label: bn ? "রিপোর্ট" : "Reports" },
  ];

  return (
    <aside
      className={`hidden w-[176px] shrink-0 flex-col bg-[#161616] px-2.5 py-3 text-white transition-all duration-300 lg:flex ${
        dim ? "lg:opacity-30 lg:blur-[2px]" : "opacity-100"
      }`}
    >
      {/* Brand */}
      <div className="flex items-center gap-2 px-1.5">
        <Image src="/images/brand/icon-dark.png" alt="" width={22} height={22} className="h-[22px] w-[22px] rounded-md" />
        <span className="font-latin text-[12px] leading-tight font-semibold">
          <span className="text-[#78D400]">Open</span> Commerce
        </span>
      </div>

      {/* Workspace */}
      <div className="mt-3 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-2 py-1.5">
        <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1E3A5F] font-latin text-[9.5px] font-bold">
          NG
          <span className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full border border-[#161616] bg-[#78D400]" />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block truncate font-latin text-[11px] font-semibold">Nakshi Ghor</span>
          <span className="block text-[9.5px] text-white/50">{bn ? "মালিক" : "Owner"}</span>
        </span>
      </div>

      {/* Search */}
      <div className="mt-2.5 flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.03] px-2 py-1.5 text-[10.5px] text-white/45">
        <Search className="h-3 w-3" />
        <span className="flex-1">{bn ? "খুঁজুন" : "Search"}</span>
        <span className="font-latin text-[9px] text-white/35">⌘K</span>
      </div>

      {/* Navigation */}
      <nav className="mt-3 flex flex-col gap-0.5">
        {items.map(({ key, icon: Icon, label, badge }) => {
          const isActive = key === active;
          return (
          <span
            key={label}
            className={`relative flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11.5px] font-medium ${
              isActive ? "bg-[#78D400]/15 text-[#A9EC52]" : "text-white/70"
            }`}
          >
            {isActive && <span className="absolute top-1.5 bottom-1.5 -left-2.5 w-[3px] rounded-r-full bg-[#78D400]" />}
            <Icon className="h-3.5 w-3.5 shrink-0" />
            <span className="flex-1 truncate">{label}</span>
            {badge && (
              <span
                className={`rounded-full px-1.5 font-latin text-[9px] font-bold ${
                  isActive ? "bg-[#78D400] text-[#0B0D0A]" : "bg-white/10 text-white/70"
                }`}
              >
                {badge}
              </span>
            )}
          </span>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="mt-auto flex flex-col gap-0.5 border-t border-white/[0.06] pt-2">
        <span className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11.5px] text-white/70">
          <Settings className="h-3.5 w-3.5" />
          {bn ? "সেটিংস" : "Settings"}
        </span>
        <span className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] text-white/80">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 font-latin text-[9px] font-bold">D</span>
          <span className="flex-1 truncate font-latin">Demo owner</span>
          <MoreHorizontal className="h-3.5 w-3.5 text-white/40" />
        </span>
      </div>
    </aside>
  );
}
