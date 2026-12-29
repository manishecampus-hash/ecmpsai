"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  LayoutDashboard,
  Loader2,
  LogOut,
  ReceiptText,
  User,
  type LucideIcon,
} from "lucide-react";
import { PartnerLogoutDialog } from "@/components/partners/partner-logout-dialog";
import { usePartnerSession } from "@/components/partners/partner-provider";
import { PartnerAvatar, partnerFocusRing } from "@/components/partners/partner-ui";
import { usePartnerPath } from "@/lib/partner-routes";
import { cn } from "@/lib/utils";

interface NavItem {
  path: string;
  label: string;
  /** Used in the phone tabs, where space is tight */
  shortLabel: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { path: "/dashboard", label: "Dashboard", shortLabel: "Dashboard", icon: LayoutDashboard },
  { path: "/dashboard/leads", label: "Leads", shortLabel: "Leads", icon: ClipboardList },
  { path: "/dashboard/invoices", label: "Invoices", shortLabel: "Invoices", icon: ReceiptText },
  { path: "/dashboard/profile", label: "Account & Profile", shortLabel: "Profile", icon: User },
];

function NavLink({ item, variant }: { item: NavItem; variant: "sidebar" | "tab" }) {
  const href = usePartnerPath(item.path);
  const isActive = usePathname() === href;
  const Icon = item.icon;

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center transition-colors",
        partnerFocusRing,
        variant === "sidebar"
          ? "h-11 gap-3 rounded-[10px] px-3 text-sm"
          : "h-[52px] flex-col justify-center gap-1 rounded-[10px] text-xs",
        isActive ? "font-semibold" : "font-medium text-slate-600 hover:text-slate-900",
        isActive && "text-red-700",
        variant === "sidebar" && (isActive ? "bg-red-50" : "hover:bg-slate-100"),
        // Raised white tab on the grey strip
        variant === "tab" &&
          isActive &&
          "bg-white shadow-[0_1px_2px_rgba(15,23,42,0.08),0_6px_14px_-6px_rgba(15,23,42,0.22)]"
      )}
    >
      <Icon className="h-[18px] w-[18px]" />
      {variant === "sidebar" ? item.label : item.shortLabel}
    </Link>
  );
}

function PortalLogo({ className }: { className: string }) {
  return (
    <div className="flex items-center gap-3">
      <Image src="/image/logo.png" alt="eCampus" width={1020} height={257} priority className={cn("w-auto", className)} />
      <span className="border-l border-slate-200 pl-3 text-[13px] font-semibold text-slate-600">
        Partners
      </span>
    </div>
  );
}

/** Sidebar (desktop) or top tabs (phone / tablet) around every portal page. */
export function PartnerShell({ children }: { children: ReactNode }) {
  const { partner, logout } = usePartnerSession();
  const [logoutOpen, setLogoutOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-slate-50">
      {/* Fixed to the viewport, so it stays put while the page scrolls */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex h-[76px] flex-shrink-0 items-center border-b border-slate-200 px-5">
          <PortalLogo className="h-8" />
        </div>
        <nav aria-label="Partner portal" className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.path} item={item} variant="sidebar" />
          ))}
        </nav>
        <div className="flex-shrink-0 border-t border-slate-200 p-3">
          {partner && (
            <div className="flex items-center gap-3 px-3 py-2">
              <PartnerAvatar name={partner.fullName} image={partner.profileImage} className="h-9 w-9" />
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-slate-900">{partner.fullName}</div>
                <div className="truncate text-xs text-slate-500">{partner.partnerCode}</div>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => setLogoutOpen(true)}
            className={cn(
              "mt-1 flex h-11 w-full items-center gap-3 rounded-[10px] px-3 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900",
              partnerFocusRing
            )}
          >
            <LogOut className="h-[18px] w-[18px]" /> Log Out
          </button>
        </div>
      </aside>

      <header className="sticky top-0 z-40 bg-white shadow-[0_8px_20px_-14px_rgba(15,23,42,0.35)] lg:hidden">
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
          <PortalLogo className="h-7" />
          <button
            type="button"
            onClick={() => setLogoutOpen(true)}
            className={cn(
              "-mr-2 inline-flex h-10 items-center gap-1.5 rounded-[10px] px-2 text-[13px] font-medium text-slate-600 hover:text-slate-900",
              partnerFocusRing
            )}
          >
            <LogOut className="h-4 w-4" /> Log Out
          </button>
        </div>
        <nav aria-label="Partner portal" className="grid grid-cols-4 gap-1 border-y border-slate-200 bg-slate-100 p-1.5 sm:px-5">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.path} item={item} variant="tab" />
          ))}
        </nav>
      </header>

      <div className="lg:pl-64">
        {partner ? (
          children
        ) : (
          <div
            role="status"
            className="flex min-h-[60vh] items-center justify-center gap-2 text-sm text-slate-500"
          >
            <Loader2 className="h-5 w-5 animate-spin text-red-600" /> Loading your partner account...
          </div>
        )}
      </div>

      <PartnerLogoutDialog open={logoutOpen} onOpenChange={setLogoutOpen} onConfirm={logout} />
    </div>
  );
}

/** Title bar and content area of one portal page. */
export function PartnerPage({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      {/* Frosted, and stays visible on desktop so the main action is always in reach */}
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur-md lg:sticky lg:top-0 lg:z-30">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-4 sm:px-6 lg:h-[75px] lg:flex-nowrap lg:px-8 lg:py-0">
          <div className="min-w-0">
            <h1 className="text-xl font-bold leading-tight text-slate-900">{title}</h1>
            <p className="mt-0.5 text-[13px] leading-snug text-slate-500 lg:truncate">{description}</p>
          </div>
          {actions && <div className="flex flex-shrink-0 items-center gap-2">{actions}</div>}
        </div>
      </div>
      {/* Extra bottom space keeps the floating WhatsApp button off the last row */}
      <main className="mx-auto max-w-6xl space-y-5 px-4 pb-24 pt-5 sm:px-6 lg:px-8 lg:pt-6">
        {children}
      </main>
    </>
  );
}
