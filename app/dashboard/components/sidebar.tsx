"use client";

import { Fragment, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useAgent } from "./agent/agent-shell";
import {
  LayoutGrid,
  Bot,
  Compass,
  GraduationCap,
  ClipboardList,
  FolderDown,
  Scale,
  ShieldCheck,
  Gift,
  Users,
  UserPlus,
  IndianRupee,
  UserCircle,
  Settings,
  X,
  ChevronsLeft,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";

type SubItem = { id: string; label: string; icon: LucideIcon; href: string };
type NavItem = { id: string; label: string; icon: LucideIcon; href: string; live?: boolean; children?: SubItem[] };

// My Chat lives inside the eCampus Agent now (Chat mode), so it has no item of its own
const navItems: NavItem[] = [
  { id: "agent", label: "eCampus Agent", icon: Bot, href: "/dashboard/agent" },
  { id: "overview", label: "Overview", icon: LayoutGrid, href: "/dashboard" },
  { id: "matcher", label: "AI Degree Finder", icon: Compass, href: "/dashboard/matcher" },
  { id: "applications", label: "My Applications", icon: ClipboardList, href: "/dashboard/applications" },
  { id: "downloads", label: "My Downloads", icon: FolderDown, href: "/dashboard/downloads" },
  { id: "profile", label: "Profile", icon: UserCircle, href: "/dashboard/profile" },
  {
    id: "invite",
    label: "Invite & Earn",
    icon: Gift,
    href: "/dashboard/invite-earn",
    // Shown open by default on every page; clicking Invite & Earn while on it folds them away
    children: [
      // Opens the Invite & Earn page (not a page of its own)
      { id: "invite-friends", label: "Invite Friends", icon: UserPlus, href: "/dashboard/invite-earn" },
      { id: "referrals", label: "My Referrals", icon: Users, href: "/dashboard/referrals" },
    ],
  },
  { id: "emi", label: "EMI Calculator", icon: IndianRupee, href: "/dashboard/education-loan-emi-calculator" },
  { id: "settings", label: "Settings", icon: Settings, href: "/dashboard/settings" },
];

export const ADVISOR_NAME = "Vishal";

const EXPANDED_WIDTH = 260;
const COLLAPSED_WIDTH = 76;
const WIDTH_SPRING = { type: "spring", stiffness: 320, damping: 34, mass: 0.9 } as const;

// ── Collapsed state, shared by every dashboard page and remembered across visits ──
const STORAGE_KEY = "ecampus_sidebar_collapsed";
const listeners = new Set<() => void>();
let collapsedValue: boolean | null = null;

function getCollapsed() {
  if (collapsedValue === null) {
    try {
      collapsedValue = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      collapsedValue = false;
    }
  }
  return collapsedValue;
}

function setCollapsed(next: boolean) {
  collapsedValue = next;
  try {
    localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
  } catch {
    // Storage unavailable — the choice still applies for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Small dark label shown beside an item while the sidebar is collapsed
function CollapsedTooltip({ label }: { label: string }) {
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-x-1 -translate-y-1/2 whitespace-nowrap rounded-lg bg-gray-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-within/item:translate-x-0 group-focus-within/item:opacity-100"
    >
      {label}
      <span className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-gray-900" />
    </span>
  );
}

function SidebarContent({ collapsed = false, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  // "eCampus Agent" opens the agent beside the dashboard (work mode) rather than going to a page
  const agent = useAgent();
  // Sub-menus the student opened or closed by hand; otherwise a group is open by default
  const [groupOpen, setGroupOpen] = useState<Record<string, boolean>>({});

  // Labels fade out quickly when collapsing and fade back in once there's room
  const labelMotion = {
    animate: collapsed ? { opacity: 0, x: -6 } : { opacity: 1, x: 0 },
    transition: collapsed ? { duration: 0.12 } : { duration: 0.22, delay: 0.1 },
  };

  return (
    <div className="flex h-full flex-col">
      {/* Brand — collapses to just the "e" mark */}
      <Link href="/" aria-label="eCampus home" className="block px-5 pt-6">
        <motion.div
          initial={false}
          animate={{ width: collapsed ? 34 : 128 }}
          transition={WIDTH_SPRING}
          className="relative h-9 overflow-hidden"
        >
          <div className="relative h-9 w-32">
            <Image
              src="/image/logo.png"
              alt="eCampus"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </motion.div>
      </Link>

      {/* Counselor status */}
      <div className="mx-3 mt-5 h-[42px]">
        <AnimatePresence initial={false} mode="popLayout">
          {collapsed ? (
            <motion.div
              key="advisor-compact"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1, transition: { type: "spring", stiffness: 420, damping: 24, delay: 0.08 } }}
              exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.1 } }}
              className="group/item relative mx-auto flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-gray-100 bg-gray-50"
            >
              <span className="text-sm font-bold text-red-600">{ADVISOR_NAME.charAt(0)}</span>
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-gray-50" />
              <CollapsedTooltip label={`Program Advisor · ${ADVISOR_NAME}`} />
            </motion.div>
          ) : (
            <motion.div
              key="advisor-full"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.22, delay: 0.12 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className="mx-2 flex h-[42px] items-center justify-between overflow-hidden whitespace-nowrap rounded-xl border border-gray-100 bg-gray-50 px-3.5"
            >
              <span className="text-xs font-medium text-gray-500">
                Program Advisor
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                {ADVISOR_NAME}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav
        className={`mt-5 flex-1 space-y-1 px-3 pb-5 ${collapsed ? "overflow-visible" : "overflow-y-auto"}`}
      >
        {/* Inside the agent's screen the agent itself isn't listed — it's the one using the dashboard */}
        {navItems.filter((item) => !(item.id === "agent" && agent?.screenMode)).map((item) => {
          const Icon = item.icon;
          const opensAgent = item.id === "agent" && agent;
          const active = opensAgent ? agent.open : item.href ? pathname === item.href || (item.id === "applications" && pathname.startsWith("/dashboard/applications/")) : false;
          const childActive = item.children?.some((c) => pathname === c.href) ?? false;
          const isGroup = Boolean(item.children?.length);
          // Groups (Invite & Earn) start open on every page; the student can still fold them by hand
          const open = isGroup && (groupOpen[item.id] ?? true);
          const className = `relative flex w-full items-center gap-3 overflow-hidden rounded-xl px-[17px] py-2.5 text-left text-sm font-medium transition-colors ${
            active
              ? "bg-red-50 text-red-600"
              : childActive
                ? "text-gray-900 hover:bg-gray-50"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`;

          const content = (
            <>
              {active && (
                <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-red-600" />
              )}
              <span className="relative flex-shrink-0">
                <Icon
                  className="h-[18px] w-[18px] transition-transform duration-200 group-hover/item:scale-110"
                  strokeWidth={1.8}
                />
                {/* live dot moves onto the icon when there's no room for it at the end */}
                <AnimatePresence initial={false}>
                  {item.live && collapsed && (
                    <motion.span
                      key="live-on-icon"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 22 }}
                      className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-green-500 ring-2 ring-white"
                    />
                  )}
                </AnimatePresence>
              </span>
              <motion.span
                initial={false}
                {...labelMotion}
                aria-hidden={collapsed}
                className="flex-1 truncate whitespace-nowrap"
              >
                {item.label}
              </motion.span>
              {item.live && (
                <motion.span
                  initial={false}
                  {...labelMotion}
                  className="h-2 w-2 flex-shrink-0 rounded-full bg-green-500"
                />
              )}
              {isGroup && (
                <motion.span initial={false} {...labelMotion} className="flex flex-shrink-0">
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                    strokeWidth={2}
                    aria-hidden
                  />
                </motion.span>
              )}
            </>
          );

          return (
            <Fragment key={item.id}>
              <div className="group/item relative">
                {opensAgent ? (
                  <button
                    type="button"
                    onClick={() => {
                      agent.toggle();
                      onNavigate?.();
                    }}
                    aria-pressed={agent.open}
                    aria-label={collapsed ? item.label : undefined}
                    className={className}
                  >
                    {content}
                  </button>
                ) : item.href ? (
                  <Link
                    href={item.href}
                    onClick={
                      isGroup
                        ? // Opens the sub-menu; clicking again while on the page folds it away
                          () => setGroupOpen((g) => ({ ...g, [item.id]: pathname === item.href ? !open : true }))
                        : undefined
                    }
                    aria-expanded={isGroup ? open : undefined}
                    aria-label={collapsed ? item.label : undefined}
                    className={className}
                  >
                    {content}
                  </Link>
                ) : (
                  <button
                    type="button"
                    aria-label={collapsed ? item.label : undefined}
                    className={className}
                  >
                    {content}
                  </button>
                )}
                {collapsed && <CollapsedTooltip label={item.label} />}
              </div>

              {/* Sub-menu */}
              <AnimatePresence initial={false}>
                {open && item.children && (
                  <motion.div
                    key={`${item.id}-sub`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className={collapsed ? "" : "overflow-hidden"}
                  >
                    <div className={collapsed ? "space-y-1 pt-1" : "ml-[26px] space-y-0.5 border-l border-gray-100 py-1 pl-3"}>
                      {item.children.map((child) => {
                        const ChildIcon = child.icon;
                        const childOn = pathname === child.href;
                        return (
                          <div key={child.id} className="group/item relative">
                            <Link
                              href={child.href}
                              onClick={onNavigate}
                              aria-current={childOn ? "page" : undefined}
                              aria-label={collapsed ? child.label : undefined}
                              className={`relative flex w-full items-center gap-2.5 overflow-hidden rounded-lg text-[13px] font-medium transition-colors ${
                                collapsed ? "justify-center rounded-xl px-[17px] py-2.5" : "px-3 py-2"
                              } ${childOn ? "bg-red-50 text-red-600" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"}`}
                            >
                              {childOn && !collapsed && (
                                <span className="absolute -left-[13px] top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-red-600" />
                              )}
                              <ChildIcon className="h-4 w-4 flex-shrink-0" strokeWidth={1.8} aria-hidden />
                              {!collapsed && <span className="truncate whitespace-nowrap">{child.label}</span>}
                            </Link>
                            {collapsed && <CollapsedTooltip label={child.label} />}
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Fragment>
          );
        })}
      </nav>
    </div>
  );
}

export default function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  const savedCollapsed = useSyncExternalStore(subscribe, getCollapsed, () => false);
  // With the eCampus Agent open beside the dashboard, the sidebar folds to icons to give the pages room
  // (the student can still open it; their saved preference is left alone)
  // (not inside the agent's laptop screen, where the dashboard shows exactly as it normally does)
  const agentCtx = useAgent();
  const agentOpen = Boolean(agentCtx?.open) && !agentCtx?.screenMode;
  const [expandedWithAgent, setExpandedWithAgent] = useState(false);
  const collapsed = agentOpen ? !expandedWithAgent : savedCollapsed;
  const toggleCollapsed = () => (agentOpen ? setExpandedWithAgent((e) => !e) : setCollapsed(!savedCollapsed));

  // Apply a remembered state instantly on load; only animate the user's own toggles
  const [animateWidth, setAnimateWidth] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimateWidth(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH }}
        transition={animateWidth ? WIDTH_SPRING : { duration: 0 }}
        className="relative z-40 hidden lg:flex lg:h-screen lg:flex-shrink-0 lg:flex-col lg:border-r lg:border-gray-100 lg:bg-white"
      >
        <SidebarContent collapsed={collapsed} />

        {/* Collapse / expand toggle on the sidebar edge */}
        <motion.button
          type="button"
          onClick={toggleCollapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          className="absolute -right-3.5 top-7 flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm transition-colors hover:border-red-200 hover:text-red-600 hover:shadow-md"
        >
          <motion.span
            initial={false}
            animate={{ rotate: collapsed ? 180 : 0 }}
            transition={WIDTH_SPRING}
            className="flex"
          >
            <ChevronsLeft className="h-4 w-4" strokeWidth={2} />
          </motion.span>
        </motion.button>
      </motion.aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-50 w-[280px] bg-white shadow-2xl lg:hidden"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="absolute right-3 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
              >
                <X className="h-4 w-4" />
              </button>
              <SidebarContent onNavigate={onClose} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
