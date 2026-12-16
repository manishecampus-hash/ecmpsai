// "use client";

// import { useState, useEffect, useRef } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { usePathname } from "next/navigation";
// import {
//   Menu,
//   UserCircle,
//   ChevronDown,
//   ChevronRight,
//   ChevronLeft,
//   Clock,
//   X,
//   Search,
//   Scale,
//   CheckCircle,
//   BookOpen,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { SignupModal } from "@/components/layout/signup-modal";
// import { categories } from "@/data/header-menu";
// import BottomNav from "../BottomNav";

// type Student = {
//   name?: string;
//   email: string;
// };

// const navLinks = [
//   { label: "Discover", href: "/discover" },
//   { label: "Compare", href: "/compare" },
//   { label: "Universities", href: "/universities" },
//   { label: "Study", href: "/study" },
//   { label: "Contact Us", href: "/contact-us" },
// ];

// function GrayIcon({
//   Icon,
//   size = 20,
//   active = false,
//   boxClass = "w-11 h-11 rounded-full",
// }) {
//   return (
//     <span
//       className={`${boxClass} bg-[#f3f4f6] border border-gray-200 flex items-center justify-center flex-shrink-0`}
//     >
//       <Icon size={size} className="text-black" strokeWidth={1.8} />
//     </span>
//   );
// }

// function CourseCard({ tag, name, duration, href = "#", image, onNavigate }) {
//   return (
//     <Link
//       href={href}
//       onClick={onNavigate}
//       className="flex items-center justify-between gap-5 border border-gray-100 rounded-2xl p-5 transition-all duration-150 hover:border-red-300 hover:-translate-y-1 hover:shadow-md"
//     >
//       <div className="min-w-0">
//         <p className="text-[11px] font-semibold uppercase tracking-widest mb-1.5 text-red-500">
//           {tag}
//         </p>
//         <p className="text-base font-medium text-gray-800 leading-snug mb-2.5">
//           {name}
//         </p>
//         <span className="flex items-center gap-1.5 text-[13px] text-gray-500">
//           <Clock size={13} className="text-green-500" strokeWidth={1.8} />
//           {duration}
//         </span>
//       </div>
//       {image && (
//         <div className="relative w-20 h-16 flex items-center justify-center flex-shrink-0">
//           <div className="absolute inset-0 rounded-2xl via-yellow-100 to-blue-100 blur-sm opacity-90" />
//           <div className="relative w-24 h-16 rounded-2xl bg-white/70 border border-white shadow-sm flex items-center justify-center">
//             <img
//               src={image}
//               alt={name}
//               className="max-w-[88%] max-h-[88%] object-contain drop-shadow-md saturate-150 contrast-110"
//             />
//           </div>
//         </div>
//       )}
//     </Link>
//   );
// }

// function ProgramDropdown({
//   open,
//   onClose,
//   dropdownRef,
// }: {
//   open: boolean;
//   onClose: () => void;
//   dropdownRef: React.RefObject<HTMLDivElement>;
// }) {
//   const [activeCat, setActiveCat] = useState(categories[0].id);
//   const [mobileStep, setMobileStep] = useState<"list" | "detail">("list");
//   const active = categories.find((c) => c.id === activeCat) || categories[0];

//   // Reset to category list every time the dropdown is (re)opened
//   useEffect(() => {
//     if (open) setMobileStep("list");
//   }, [open]);

//   if (!open) return null;

//   const handleCategoryClick = (id: string) => {
//     setActiveCat(id);
//     setMobileStep("detail"); // mobile: drill into courses
//   };

//   return (
//     <div
//       ref={dropdownRef}
//       className="fixed top-[80px] left-1/2 -translate-x-1/2 w-[1040px] max-w-[calc(100vw-16px)] sm:max-w-[calc(100vw-32px)] bg-[#f7fbff] rounded-2xl sm:rounded-3xl border border-gray-200 shadow-2xl z-[999] overflow-hidden"
//     >
//       <div className="flex flex-col md:flex-row max-h-[80vh] md:max-h-[520px]">
//         {/* ===== Sidebar: category list ===== */}
//         {/* Desktop: always visible. Mobile: only visible when mobileStep === "list" */}
//         <aside
//           className={`${
//             mobileStep === "list" ? "block" : "hidden"
//           } md:block w-full md:w-72 border-b md:border-b-0 md:border-r border-gray-100 py-2 md:py-3 flex-shrink-0 bg-gray-50/80 overflow-y-auto max-h-[80vh] md:max-h-[520px] custom-scroll`}
//         >
//           {categories.map((cat) => {
//             const isActive = cat.id === activeCat;
//             return (
//               <button
//                 key={cat.id}
//                 onMouseEnter={() => setActiveCat(cat.id)}
//                 onClick={() => handleCategoryClick(cat.id)}
//                 className={`w-[95%] mx-auto flex items-center gap-3.5 px-4 py-3 text-left rounded-xl transition-all duration-150 ${
//                   isActive
//                     ? "bg-[#fde9eb] text-red-700 font-semibold"
//                     : "text-black hover:bg-[#fde9eb]/60 hover:text-red-600"
//                 }`}
//               >
//                 <GrayIcon
//                   Icon={cat.Icon}
//                   size={18}
//                   active={isActive}
//                   boxClass="w-10 h-10 rounded-full"
//                 />
//                 <span className="leading-tight flex-1 text-[15px]">
//                   {cat.label}
//                 </span>
//                 <ChevronRight
//                   size={15}
//                   className={isActive ? "text-red-500" : "text-black"}
//                   strokeWidth={1.8}
//                 />
//               </button>
//             );
//           })}
//         </aside>

//         {/* ===== Content: course cards for active category ===== */}
//         {/* Desktop: always visible. Mobile: only visible when mobileStep === "detail" */}
//         <div
//           className={`${
//             mobileStep === "detail" ? "flex" : "hidden"
//           } md:flex flex-1 flex-col p-4 md:p-6 overflow-y-auto max-h-[80vh] md:max-h-[520px] custom-scroll`}
//         >
//           {/* Mobile-only back header */}
//           <button
//             onClick={() => setMobileStep("list")}
//             className="md:hidden flex items-center gap-2 mb-4 text-sm font-semibold text-gray-700"
//           >
//             <ChevronLeft size={18} strokeWidth={2} />
//             {active.label}
//           </button>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
//             {active.courses.map((c, i) => (
//               <CourseCard key={i} {...c} onNavigate={onClose} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Mobile menu: Programs is a direct button (not inside this drawer anymore)
// function MobileDrawer({
//   open,
//   onClose,
//   student,
//   displayName,
//   onLogout,
//   onSignup,
//   pathname,
// }) {
//   const isActive = (href: string) => {
//     const basePath = href.split("?")[0];
//     return pathname === basePath || pathname.startsWith(basePath);
//   };

//   // Prevent body scroll when drawer is open
//   useEffect(() => {
//     if (open) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "";
//     }
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [open]);

//   return (
//     <>
//       {/* Backdrop */}
//       {open && (
//         <div
//           className="fixed inset-0 bg-black/40 z-[55] md:hidden"
//           onClick={onClose}
//         />
//       )}

//       {/* Drawer panel */}
//       <div
//         className={`fixed top-0 right-0 bottom-0 w-[85vw] max-w-[340px] bg-white z-[60] flex flex-col shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
//           open ? "translate-x-0" : "translate-x-full"
//         }`}
//       >
//         {/* Drawer header */}
//         <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0">
//           <span className="text-sm font-bold text-gray-800">Menu</span>
//           <button
//             onClick={onClose}
//             className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
//           >
//             <X size={18} className="text-gray-700" strokeWidth={1.8} />
//           </button>
//         </div>

//         {/* Scrollable content */}
//         <div className="flex-1 overflow-y-auto custom-scroll">
//           <div className="px-4 pt-4 pb-6 space-y-1.5">
//             {/* Navigation section */}

//             {navLinks
//               .filter(
//                 (link) =>
//                   !["/discover", "/compare", "/apply", "/study"].includes(
//                     link.href,
//                   ),
//               )
//               .map((link) => (
//                 <Link
//                   key={link.href}
//                   href={link.href}
//                   onClick={onClose}
//                   className={`block px-4 py-2.5 rounded-full text-[15px] font-medium transition-colors ${
//                     isActive(link.href)
//                       ? "bg-gray-100 text-gray-900"
//                       : "text-gray-700 hover:bg-gray-50"
//                   }`}
//                 >
//                   {link.label}
//                 </Link>
//               ))}

//             {/* Auth section */}
//             <div className="mt-4 border-t border-gray-200 pt-4">
//               {student ? (
//                 <>
//                   <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-gray-200 bg-gray-50 mb-2">
//                     <UserCircle className="w-4 h-4 text-indigo-600" />
//                     <span className="text-sm font-semibold text-gray-900">
//                       Hi, {displayName}
//                     </span>
//                   </div>
//                   <Button
//                     onClick={() => {
//                       onLogout();
//                       onClose();
//                     }}
//                     variant="ghost"
//                     className="w-full justify-start text-gray-700"
//                   >
//                     Logout
//                   </Button>
//                 </>
//               ) : (
//                 <div className="flex items-center gap-2">
//                   <Link href="/login" onClick={onClose}>
//                     <Button
//                       variant="outline"
//                       className="w-24 border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-black"
//                     >
//                       Login
//                     </Button>
//                   </Link>
//                   <Button
//                     className="  px-4 py-2.5 rounded-md text-[15px] font-medium transition-colors  text-gray-700 bg-white hover:bg-gray-50 "
//                     onClick={() => {
//                       onSignup();
//                       onClose();
//                     }}
//                   >
//                     Sign Up
//                   </Button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export function Navbar() {
//   const [student, setStudent] = useState<Student | null>(null);
//   const [showSignupModal, setShowSignupModal] = useState(false);
//   const [activeMenu, setActiveMenu] = useState<string | null>(null);
//   const [floating, setFloating] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const pathname = usePathname();

//   // FIX: split the single shared ref into three separate refs so outside-click
//   // detection can correctly check the desktop trigger, the mobile trigger, and
//   // the dropdown panel independently. Previously both the <nav> and the
//   // ProgramDropdown wrapper used the SAME `dropdownRef`, so the later-rendered
//   // element (the dropdown wrapper) silently overwrote `dropdownRef.current`,
//   // meaning the Programs button was never recognized as "inside" the ref.
//   // That caused the mousedown handler to immediately close the menu, and then
//   // the click handler right after would toggle it open again — so the dropdown
//   // would flicker instead of closing properly.
//   const desktopTriggerRef = useRef<HTMLDivElement>(null);
//   const mobileTriggerRef = useRef<HTMLButtonElement>(null);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const handleScroll = () => setFloating(window.scrollY > 0);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       const target = event.target as Node;

//       const clickedInsideDesktopTrigger =
//         desktopTriggerRef.current && desktopTriggerRef.current.contains(target);
//       const clickedInsideMobileTrigger =
//         mobileTriggerRef.current && mobileTriggerRef.current.contains(target);
//       const clickedInsideDropdown =
//         dropdownRef.current && dropdownRef.current.contains(target);

//       if (
//         !clickedInsideDesktopTrigger &&
//         !clickedInsideMobileTrigger &&
//         !clickedInsideDropdown
//       ) {
//         setActiveMenu(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   useEffect(() => {
//     const readStudent = () => {
//       const saved = localStorage.getItem("ecampus_student");
//       setStudent(saved ? JSON.parse(saved) : null);
//     };
//     readStudent();
//     window.addEventListener("ecampus-auth-change", readStudent);
//     return () => window.removeEventListener("ecampus-auth-change", readStudent);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("ecampus_student");
//     window.dispatchEvent(new Event("ecampus-auth-change"));
//     setStudent(null);
//   };

//   const isActive = (href: string) => {
//     const basePath = href.split("?")[0];
//     return pathname === basePath || pathname.startsWith(basePath);
//   };

//   const displayName =
//     student?.name?.split(" ")[0] ?? student?.email?.split("@")[0];

//   const toggle = (menu: string, e: React.MouseEvent) => {
//     e.stopPropagation();
//     setActiveMenu(activeMenu === menu ? null : menu);
//     setMobileOpen(false);
//   };

//   const closeAll = () => {
//     setActiveMenu(null);
//     setMobileOpen(false);
//   };

//   // Bottom nav links - first 4 items only
//   const bottomNavLinks = navLinks.slice(0, 4);

//   return (
//     <>
//       <style>{`
//         .custom-scroll {
//           scrollbar-width: thin;
//           scrollbar-color: #e5e7eb transparent;
//         }
//         .custom-scroll::-webkit-scrollbar { width: 4px; }
//         .custom-scroll::-webkit-scrollbar-track { background: transparent; }
//         .custom-scroll::-webkit-scrollbar-thumb {
//           background-color: #e5e7eb;
//           border-radius: 99px;
//         }
//         .custom-scroll::-webkit-scrollbar-thumb:hover {
//           background-color: #d1d5db;
//         }
//       `}</style>

//       <header className="fixed top-0 left-0 right-0 z-50 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16">
//             {/* Left side: Hamburger (mobile only) + Logo */}
//             {/* CHANGED: Hamburger button moved here, to the left of the logo, mobile-only */}
//             <div className="flex items-center gap-2">
//               <button
//                 className="md:hidden p-2 text-gray-800"
//                 onClick={() => setMobileOpen((prev) => !prev)}
//                 aria-label="Toggle menu"
//               >
//                 {mobileOpen ? (
//                   <X className="w-6 h-6" />
//                 ) : (
//                   <Menu className="w-6 h-6" />
//                 )}
//               </button>

//               <Link
//                 href="/"
//                 className="flex items-center gap-2 flex-shrink-0 group"
//                 onClick={closeAll}
//               >
//                 <div className="relative w-32 h-16 cursor-pointer">
//                   <Image
//                     src="/image/logo.png"
//                     alt="Logo"
//                     fill
//                     className="object-contain  transition-transform duration-300 group-hover:scale-105"
//                     priority
//                   />
//                 </div>
//               </Link>
//             </div>

//             {/* Desktop Navigation */}
//             <nav
//               className="hidden md:flex items-center gap-1"
//               ref={desktopTriggerRef}
//             >
//               <button
//                 onClick={(e) => toggle("program", e)}
//                 className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[15px] font-medium transition-all duration-200 ${
//                   activeMenu !== "program"
//                     ? "bg-[#FFF5F5] text-red-600 border-[#FDE2E2]"
//                     : "bg-white text-gray-600 border-gray-300"
//                 }`}
//               >
//                 Programs
//                 <ChevronDown
//                   className={`w-4 h-4 transition-transform duration-200 ${
//                     activeMenu === "program" ? "rotate-180" : "rotate-0"
//                   } ${
//                     activeMenu !== "program" ? "text-red-600" : "text-gray-600"
//                   }`}
//                 />
//               </button>

//               {navLinks.map((link) => (
//                 <Link
//                   key={link.href}
//                   href={link.href}
//                   onClick={closeAll}
//                   className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${
//                     isActive(link.href)
//                       ? "bg-gray-100 text-gray-900"
//                       : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
//                   }`}
//                 >
//                   {link.label}
//                 </Link>
//               ))}
//             </nav>

//             {/* Right side */}
//             <div className="flex items-center gap-2">
//               {/* Desktop auth */}
//               {student ? (
//                 <div className="hidden sm:flex items-center gap-3">
//                   <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5">
//                     <UserCircle className="w-4 h-4 text-indigo-600" />
//                     <span className="text-sm font-semibold text-gray-900">
//                       Hi, {displayName}
//                     </span>
//                   </div>
//                   <Button
//                     onClick={handleLogout}
//                     variant="ghost"
//                     size="sm"
//                     className="text-gray-600 hover:text-gray-900"
//                   >
//                     Logout
//                   </Button>
//                 </div>
//               ) : (
//                 <div className="hidden sm:flex items-center gap-2">
//                   <Button
//                     size="sm"
//                     onClick={() => setShowSignupModal(true)}
//                     className="bg-white text-gray-800 border border-gray-300 rounded-full hover:bg-gray-100 hover:text-gray-900"
//                   >
//                     Sign Up
//                   </Button>
//                 </div>
//               )}

//               {/* Mobile Programs button - direct button, same style as desktop */}
//               <button
//                 ref={mobileTriggerRef}
//                 onClick={(e) => toggle("program", e)}
//                 className={`md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-medium transition-all duration-200 ${
//                   activeMenu !== "program"
//                     ? "bg-[#FFF5F5] text-red-600 border-[#FDE2E2]"
//                     : "bg-white text-gray-600 border-gray-300"
//                 }`}
//               >
//                 Programs
//                 <ChevronDown
//                   className={`w-3.5 h-3.5 transition-transform duration-200 ${
//                     activeMenu === "program" ? "rotate-180" : "rotate-0"
//                   } ${
//                     activeMenu !== "program" ? "text-red-600" : "text-gray-600"
//                   }`}
//                 />
//               </button>

//               {/* REMOVED: Hamburger button used to be here on the right side.
//                   It has been moved to the top-left, next to the logo. */}
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Program dropdown - shared between desktop button and mobile button */}
//       <ProgramDropdown
//         open={activeMenu === "program"}
//         onClose={closeAll}
//         dropdownRef={dropdownRef}
//       />

//       {/* Mobile Drawer */}
//       <MobileDrawer
//         open={mobileOpen}
//         onClose={closeAll}
//         student={student}
//         displayName={displayName}
//         onLogout={handleLogout}
//         onSignup={() => setShowSignupModal(true)}
//         pathname={pathname}
//       />

//       {/* Bottom Navigation Bar - Modern Design */}
//       <BottomNav />
//       {/* Signup Modal */}
//       <SignupModal
//         isOpen={showSignupModal}
//         onClose={() => setShowSignupModal(false)}
//         onSwitchToLogin={() => setShowSignupModal(false)}
//       />
//     </>
//   );
// }

"use client";

import { useState, useEffect, useMemo, useRef, type ComponentType } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  UserCircle,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Clock,
  X,
  Search,
  Scale,
  CheckCircle,
  BookOpen,
  Building2,
  Phone,
  LogOut,
  GraduationCap,
  Briefcase,
  School,
  Award,
  Globe,
  Laptop,
  ArrowRight,
  Compass,
  Sparkles,
  Wrench,
  Newspaper,
  Info,
  CalendarDays,
  Gift,
  HelpCircle,
  Home,
  Link2,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedDrawer from "@/components/AnimatedDrawer";
// import BottomNav from "../BottomNav"; // bottom bar disabled for now (see render below)
import { BOTTOM_NAV_LINKS, BOTTOM_NAV_AI_LINK } from "../BottomNav";
import { performLogout } from "@/components/auth/auth-context";
import { GLA_BRAND_BANNER } from "@/components/landing-page/gla-online-data";
import { CroppedLogo, uniLogoForPath } from "@/components/landing-page/uni-lp-logos";

// The auth modal is dynamically imported so initial bundle remains lightweight.
const SignupModal = dynamic(() => import("@/components/layout/signup-modal").then((m) => m.SignupModal), { ssr: false });

// Icons the menu commonly uses; any other CMS icon name is loaded on demand,
// so the whole lucide library isn't shipped with every page.
const KNOWN_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  BookOpen, GraduationCap, Briefcase, School, Award, Globe, Laptop, Building2, Scale, Search, Clock, CheckCircle, Phone,
};

function LucideByName({ name, className }: { name: string; className?: string }) {
  const [Loaded, setLoaded] = useState<ComponentType<{ className?: string }> | null>(null);
  const Known = KNOWN_ICONS[name];
  useEffect(() => {
    if (Known) return;
    let alive = true;
    import("lucide-react").then((icons) => {
      const Found = (icons as any)[name];
      if (alive && Found) setLoaded(() => Found);
    });
    return () => { alive = false; };
  }, [name, Known]);
  const Icon = Known || Loaded || BookOpen;
  return <Icon className={className} />;
}

type Student = {
  name?: string;
  email?: string;
  phone?: string;
};

// A header menu item as it comes from the admin panel (/menus/header), normalised
type HeaderNavLink = {
  id?: string;
  label: string;
  href: string;
  target?: string;
  icon?: string;
  children?: HeaderNavLink[];
};

const EXTERNAL_HREF = /^(https?:|mailto:|tel:)/i;

// "/Compare/?x=1#y" -> "/compare"; used to compare menu hrefs with the current path
function normalizePath(href: string) {
  const path = (href || "").split(/[?#]/)[0].toLowerCase().replace(/\/+$/, "");
  return path === "" ? "/" : path;
}

function isExternalLink(link: { href: string; target?: string }) {
  return link.target === "_blank" || EXTERNAL_HREF.test(link.href);
}

function isPathActive(href: string, pathname: string) {
  if (!href || href === "#" || href.startsWith("#") || EXTERNAL_HREF.test(href)) return false;
  const base = normalizePath(href);
  const current = normalizePath(pathname || "/");
  if (base === "/") return current === "/";
  return current === base || current.startsWith(`${base}/`);
}

// Header items from the admin panel carry no icon today, so each one is matched by its URL and
// label. Order matters: the first pattern that matches wins ("AI Compare" -> Scale, not Sparkles).
const NAV_ICON_RULES: Array<[RegExp, LucideIcon]> = [
  [/compare/, Scale],
  [/discover|explore/, Search],
  [/universit|college|institute/, Building2],
  [/\blms\b|learn|classroom/, BookOpen],
  [/tool/, Wrench],
  [/contact|support/, Phone],
  [/job|career|placement/, Briefcase],
  [/program|course|degree|\bmba\b|\bbba\b|\bmca\b|\bbca\b/, GraduationCap],
  [/certif/, Award],
  [/blog|news|article/, Newspaper],
  [/event|webinar/, CalendarDays],
  [/invite|refer|earn/, Gift],
  [/faq|help/, HelpCircle],
  [/about/, Info],
  [/\bai\b|assistant|chat/, Sparkles],
  [/^\/ |\bhome\b/, Home],
];

function resolveNavIcon(link: { href: string; label: string }): LucideIcon {
  const haystack = `${normalizePath(link.href)} ${(link.label || "").toLowerCase()}`;
  for (const [pattern, Icon] of NAV_ICON_RULES) {
    if (pattern.test(haystack)) return Icon;
  }
  return EXTERNAL_HREF.test(link.href) ? ExternalLink : Compass;
}

// Admin-set icon (Lucide name or image URL) wins; otherwise the matched one
function NavItemIcon({ link, className }: { link: HeaderNavLink; className?: string }) {
  if (link.icon) return <CategoryIcon icon={link.icon} className={className} />;
  const Icon = resolveNavIcon(link);
  return <Icon className={className} strokeWidth={1.8} />;
}

// next/link for in-app routes; a plain anchor for external URLs or links the admin set to open in a new tab
function MenuLink({
  link,
  className,
  onClick,
  children,
  ariaCurrent,
}: {
  link: HeaderNavLink;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
  ariaCurrent?: boolean;
}) {
  if (isExternalLink(link)) {
    return (
      <a
        href={link.href}
        target={link.target || "_self"}
        rel={link.target === "_blank" ? "noopener noreferrer" : undefined}
        onClick={onClick}
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      href={link.href}
      onClick={onClick}
      className={className}
      aria-current={ariaCurrent ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

function CategoryIcon({ icon, className }: { icon: any; className?: string }) {
  if (!icon) return <BookOpen className={className} />;

  // If it's a React component / function, render it directly
  if (typeof icon === "function" || (typeof icon === "object" && icon !== null)) {
    const IconComp = icon;
    return <IconComp className={className} />;
  }

  // If it's a string, check if it's an image URL or Lucide icon name
  if (typeof icon === "string") {
    if (icon.startsWith("http") || icon.startsWith("/") || icon.includes(".")) {
      return <img src={icon} alt="" className="w-5 h-5 object-contain rounded-sm flex-shrink-0" />;
    }
    return <LucideByName name={icon} className={className} />;
  }

  return <BookOpen className={className} />;
}

function GrayIcon({
  icon,
  size = 20,
  active = false,
  boxClass = "w-11 h-11 rounded-full",
}: {
  icon: any;
  size?: number;
  active?: boolean;
  boxClass?: string;
}) {
  return (
    <span
      className={`${boxClass} bg-[#f3f4f6] border border-gray-200 flex items-center justify-center flex-shrink-0`}
    >
      <CategoryIcon icon={icon} className="text-black w-[18px] h-[18px]" />
    </span>
  );
}

function CourseCard({
  tag,
  name,
  duration,
  href = "#",
  image,
  onNavigate,
}: {
  tag: string;
  name: string;
  duration: string;
  href?: string;
  image?: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="flex items-center justify-between gap-5 bg-white border border-gray-100 rounded-2xl p-5 transition-all duration-150 hover:border-red-300 hover:-translate-y-1 hover:shadow-md"
    >
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-widest mb-1.5 text-red-500">
          {tag}
        </p>
        <p className="text-base font-medium text-gray-800 leading-snug mb-2.5">
          {name}
        </p>
        <span className="flex items-center gap-1.5 text-[13px] text-gray-500">
          <Clock size={13} className="text-green-500" strokeWidth={1.8} />
          {duration}
        </span>
      </div>
      {image && (
        <div className="relative w-20 h-16 flex items-center justify-center flex-shrink-0">
          <div className="absolute inset-0 rounded-2xl via-yellow-100 to-blue-100 blur-sm opacity-90" />
          <div className="relative w-24 h-16 rounded-2xl bg-white/70 border border-white shadow-sm flex items-center justify-center">
            <img
              src={image}
              alt={name}
              className="max-w-[88%] max-h-[88%] object-contain drop-shadow-md saturate-150 contrast-110"
            />
          </div>
        </div>
      )}
    </Link>
  );
}

function ProgramDropdown({
  open,
  onClose,
  dropdownRef,
  categories,
  activeCat,
  setActiveCat,
}: {
  open: boolean;
  onClose: () => void;
  dropdownRef: React.RefObject<HTMLDivElement>;
  categories: any[];
  activeCat: string;
  setActiveCat: (id: string) => void;
}) {
  const [mobileStep, setMobileStep] = useState<"list" | "detail">("list");

  // Reset to category list every time the dropdown is (re)opened
  useEffect(() => {
    if (open) setMobileStep("list");
  }, [open]);

  if (!open || categories.length === 0) return null;

  const currentActiveCatId = activeCat || (categories[0] ? categories[0].id : "");
  const active = categories.find((c) => c.id === currentActiveCatId) || categories[0];

  const handleCategoryClick = (id: string) => {
    setActiveCat(id);
    setMobileStep("detail"); // mobile: drill into courses
  };

  return (
    <div
      ref={dropdownRef}
      className="fixed top-[80px] left-1/2 -translate-x-1/2 w-[1040px] max-w-[calc(100vw-16px)] sm:max-w-[calc(100vw-32px)] bg-[#f7fbff] rounded-2xl sm:rounded-3xl border border-gray-200 shadow-2xl z-[999] overflow-hidden"
    >
      <div className="flex flex-col md:flex-row max-h-[80vh] md:max-h-[520px]">
        {/* ===== Sidebar: category list ===== */}
        {/* Desktop: always visible. Mobile: only visible when mobileStep === "list" */}
        <aside
          className={`${
            mobileStep === "list" ? "block" : "hidden"
          } md:block w-full md:w-72 border-b md:border-b-0 md:border-r border-gray-100 py-2 md:py-3 flex-shrink-0 bg-gray-50/80 overflow-y-auto max-h-[80vh] md:max-h-[520px] custom-scroll`}
        >
          {categories.map((cat) => {
            const isActive = cat.id === currentActiveCatId;
            return (
              <button
                key={cat.id}
                onMouseEnter={() => setActiveCat(cat.id)}
                onClick={() => handleCategoryClick(cat.id)}
                className={`w-[95%] mx-auto flex items-center gap-3.5 px-4 py-3 text-left rounded-xl transition-all duration-150 ${
                  isActive
                    ? "bg-[#fde9eb] text-red-700 font-semibold"
                    : "text-black hover:bg-[#fde9eb]/60 hover:text-red-600"
                }`}
              >
                <GrayIcon
                  icon={cat.Icon}
                  size={18}
                  active={isActive}
                  boxClass="w-10 h-10 rounded-full"
                />
                <span className="leading-tight flex-1 text-[15px]">
                  {cat.label}
                </span>
                <ChevronRight
                  size={15}
                  className={isActive ? "text-red-500" : "text-black"}
                  strokeWidth={1.8}
                />
              </button>
            );
          })}
        </aside>

        {/* ===== Content: course cards for active category ===== */}
        {/* Desktop: always visible. Mobile: only visible when mobileStep === "detail" */}
        <div
          className={`${
            mobileStep === "detail" ? "flex" : "hidden"
          } md:flex flex-1 flex-col p-4 md:p-6 overflow-y-auto max-h-[80vh] md:max-h-[520px] custom-scroll`}
        >
          {/* Mobile-only back header */}
          <button
            onClick={() => setMobileStep("list")}
            className="md:hidden flex items-center gap-2 mb-4 text-sm font-semibold text-gray-700"
          >
            <ChevronLeft size={18} strokeWidth={2} />
            {active.label}
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {active.courses.map((c: any, i: number) => (
              <CourseCard key={i} {...c} onNavigate={onClose} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Mobile sidebar: every header link from the admin panel (plus the bottom-bar destinations), with
// icons, styled like the dashboard sidebar. Profile / logout live in the header, not here.
function DrawerItem({
  link,
  pathname,
  onNavigate,
  depth = 0,
}: {
  link: HeaderNavLink;
  pathname: string;
  onNavigate: () => void;
  depth?: number;
}) {
  const children = (link.children || []).filter((c) => c && c.label);
  const hasChildren = children.length > 0;
  const childActive = hasChildren && children.some((c) => isPathActive(c.href, pathname));
  const selfActive = isPathActive(link.href, pathname);
  const [expanded, setExpanded] = useState(childActive);
  const external = isExternalLink(link);
  const active = selfActive || childActive;
  // A parent with a real URL keeps it: the label navigates and the chevron opens the group
  const parentNavigates = hasChildren && link.href && link.href !== "#" && link.href !== "/";

  const rowClass = `group relative flex w-full items-center gap-3 rounded-xl py-2 text-left text-sm font-medium transition-colors ${
    depth > 0 ? "pl-2 pr-3" : "px-3"
  } ${
    active
      ? "bg-red-50 text-red-600"
      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900 active:bg-gray-100"
  }`;

  const content = (
    <>
      {active && depth === 0 && (
        <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-red-600" />
      )}
      <span
        className={`flex flex-shrink-0 items-center justify-center rounded-lg border transition-colors ${
          depth > 0 ? "h-7 w-7" : "h-9 w-9"
        } ${
          active
            ? "border-red-100 bg-white text-red-600"
            : "border-gray-100 bg-gray-50 text-gray-600 group-hover:border-gray-200 group-hover:text-gray-900"
        }`}
      >
        <NavItemIcon link={link} className={depth > 0 ? "h-4 w-4" : "h-[18px] w-[18px]"} />
      </span>
      <span className="min-w-0 flex-1 truncate">{link.label}</span>
      {external && !hasChildren && (
        <ExternalLink className="h-3.5 w-3.5 flex-shrink-0 text-gray-300" aria-label="Opens in a new tab" />
      )}
    </>
  );

  const chevron = (
    <ChevronDown
      className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 ${
        expanded ? "rotate-180" : ""
      } ${active ? "text-red-400" : "text-gray-400"}`}
    />
  );

  return (
    <li>
      {!hasChildren ? (
        <MenuLink link={link} onClick={onNavigate} className={rowClass} ariaCurrent={selfActive}>
          {content}
        </MenuLink>
      ) : parentNavigates ? (
        <div className={`${rowClass} !p-0`}>
          <MenuLink
            link={link}
            onClick={onNavigate}
            className="flex min-w-0 flex-1 items-center gap-3 py-2 pl-3"
            ariaCurrent={selfActive}
          >
            {content}
          </MenuLink>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={`${expanded ? "Collapse" : "Expand"} ${link.label}`}
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
          >
            {chevron}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className={rowClass}
        >
          {content}
          {chevron}
        </button>
      )}

      {hasChildren && (
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="ml-[29px] space-y-0.5 overflow-hidden border-l border-gray-100 pl-2"
            >
              <li className="h-1" aria-hidden />
              {children.map((child, i) => (
                <DrawerItem
                  key={child.id || `${child.href}-${i}`}
                  link={child}
                  pathname={pathname}
                  onNavigate={onNavigate}
                  depth={depth + 1}
                />
              ))}
              <li className="h-1" aria-hidden />
            </motion.ul>
          )}
        </AnimatePresence>
      )}
    </li>
  );
}

function MobileDrawer({
  open,
  onClose,
  pathname,
  navLinks,
  hasPrograms,
  onOpenPrograms,
  isLoggedIn,
  onSignup,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  navLinks: HeaderNavLink[];
  hasPrograms: boolean;
  onOpenPrograms: () => void;
  isLoggedIn: boolean;
  onSignup: () => void;
}) {
  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Admin links first (in admin order), then any bottom-bar destination the admin menu doesn't
  // already cover, so the sidebar always holds every link the mobile menus offer.
  const items = useMemo(() => {
    const valid = navLinks.filter((l) => l && l.label && l.href);
    const seen = new Set(valid.map((l) => normalizePath(l.href)));
    const extras: HeaderNavLink[] = [];
    for (const l of [...BOTTOM_NAV_LINKS, BOTTOM_NAV_AI_LINK]) {
      const key = normalizePath(l.href);
      if (seen.has(key)) continue;
      seen.add(key);
      extras.push({ label: l.label, href: l.href, target: "_self" });
    }
    return [...valid, ...extras];
  }, [navLinks]);

  return (
    <AnimatedDrawer open={open} onClose={onClose} width="w-[86vw] max-w-[320px]">
      <div className="flex min-h-full flex-col">
        <nav aria-label="Main menu" className="flex-1 px-3 pb-4 pt-4">
          {hasPrograms && (
            <button
              type="button"
              onClick={onOpenPrograms}
              className="group mb-4 flex w-full items-center gap-3 rounded-2xl border border-red-100 bg-gradient-to-r from-red-50 via-rose-50/70 to-white px-3 py-2.5 text-left transition-colors hover:border-red-200 active:scale-[0.99]"
            >
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-white text-red-600 shadow-sm ring-1 ring-red-100">
                <GraduationCap className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-red-700">Programs</span>
                <span className="block truncate text-[11px] font-medium text-red-500/80">
                  Explore all courses
                </span>
              </span>
              <ChevronRight className="h-4 w-4 flex-shrink-0 text-red-400 transition-transform group-hover:translate-x-0.5" />
            </button>
          )}

          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">
            Menu
          </p>
          <ul className="space-y-0.5">
            {items.map((link, i) => (
              <DrawerItem
                key={link.id || `${link.href}-${i}`}
                link={link}
                pathname={pathname}
                onNavigate={onClose}
              />
            ))}
          </ul>
        </nav>

        {!isLoggedIn && (
          <div className="border-t border-gray-100 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-900">Get personalised guidance</p>
              <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
                Create a free account to save programs and track applications.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSignup();
                }}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-red-600 via-[#ee2c3c] to-rose-600 py-2 text-xs font-bold text-white shadow-[0_4px_14px_rgba(238,44,60,0.3)] transition-transform active:scale-[0.98]"
              >
                Sign Up
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </AnimatedDrawer>
  );
}

const DEFAULT_HEADER_NAV_LINKS = [
  { label: "Discover", href: "/discover", target: "_self" },
  { label: "AI Compare", href: "/compare", target: "_self" },
  { label: "Universities", href: "/universities", target: "_self" },
  { label: "LMS", href: "/lms", target: "_self" },
  { label: "Smart Tools", href: "/tools", target: "_self" },
  { label: "Contact Us", href: "/contact-us", target: "_self" },
];

export function Navbar() {
  const [student, setStudent] = useState<Student | null>(null);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [signupRequested, setSignupRequested] = useState(false);

  useEffect(() => {
    if (showSignupModal) setSignupRequested(true);
  }, [showSignupModal]);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [floating, setFloating] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  // Landing pages (/lp/...) keep the header minimal: logo + sign up only
  const isLandingPage = pathname?.startsWith("/lp/") ?? false;
  // The partner program pages (/partners* or partners.* subdomain) show only the logo:
  // no nav links, menus, student Sign Up button, or student session profile
  const [onPartnersSubdomain, setOnPartnersSubdomain] = useState(false);
  useEffect(() => {
    setOnPartnersSubdomain(
      typeof window !== "undefined" &&
        window.location.hostname.toLowerCase().startsWith("partners.")
    );
  }, []);
  const isPartnersPage =
    onPartnersSubdomain ||
    pathname === "/partners" ||
    (pathname?.startsWith("/partners/") ?? false);
  const hideNavLinks = isLandingPage || isPartnersPage;
  // GLA landing page: the co-branded GLA × eCampus banner sits in the navbar
  const isGlaLanding = /^\/lp\/[^/]*gla/i.test(pathname ?? "");
  // CU / VGU landing pages: the university logo from the hero's "Accelerate Your Career" pill
  const uniLandingLogo = uniLogoForPath(pathname);
  const [lpHeaderHidden, setLpHeaderHidden] = useState(false);
  useEffect(() => {
    if (!isLandingPage) {
      setLpHeaderHidden(false);
      return;
    }
    // Same trigger point as the in-page sub-header (400px). Once the visitor has scrolled past the
    // FAQs, the sub-header hides and this header (logo + call button) comes back.
    const onScroll = () => {
      const faq = document.getElementById("lp-faq");
      const pastFaq = Boolean(faq && faq.getBoundingClientRect().bottom <= 64);
      setLpHeaderHidden(window.scrollY > 400 && !pastFaq);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isLandingPage]);

  const [headerNavLinks, setHeaderNavLinks] = useState<HeaderNavLink[]>(DEFAULT_HEADER_NAV_LINKS);
  const [programsMenu, setProgramsMenu] = useState<any[]>([]);
  const [activeCat, setActiveCat] = useState<string>("");

  useEffect(() => {
    if (programsMenu && programsMenu.length > 0 && !activeCat) {
      setActiveCat(programsMenu[0].id || programsMenu[0].label.toLowerCase().replace(/\s+/g, "-"));
    }
  }, [programsMenu, activeCat]);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";

    const normalizeUrl = (url: string) => {
      if (!url) return "/";
      if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("#") || url.startsWith("/")) {
        return url;
      }
      return `/${url}`;
    };

    // Fetch Header Links
    fetch(`${apiUrl}/menus/header`)
      .then((res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (data && data.items && data.items.length > 0) {
          const byOrder = (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0);
          const toLink = (item: any): HeaderNavLink => ({
            id: item.id,
            label: String(item.label).trim(),
            href: normalizeUrl(item.url),
            target: item.target || "_self",
            icon: typeof item.icon === "string" && item.icon.trim() ? item.icon.trim() : undefined,
            children: Array.isArray(item.children)
              ? [...item.children].filter((c: any) => c && c.label).sort(byOrder).map(toLink)
              : [],
          });
          const links = [...data.items]
            .filter((item: any) => item && item.label && String(item.label).trim())
            .sort(byOrder)
            .map(toLink);
          setHeaderNavLinks(links);
        } else {
          setHeaderNavLinks([]);
        }
      })
      .catch(() => {
        setHeaderNavLinks([]);
      });

    // Fetch Programs Menu
    fetch(`${apiUrl}/menus/programs`)
      .then((res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (data && data.items && data.items.length > 0) {
          const fetchedCats = data.items.map((cat: any) => ({
            id: cat.id || cat.label.toLowerCase().replace(/\s+/g, "-"),
            label: cat.label,
            Icon: cat.icon || "BookOpen",
            courses: (cat.children || []).map((child: any) => ({
              tag: child.type || "",
              name: child.label,
              duration: child.duration || "",
              href: normalizeUrl(child.url || "#"),
              image: child.icon || "",
              target: child.target || "_self",
            }))
          }));
          setProgramsMenu(fetchedCats);
          if (fetchedCats.length > 0) {
            setActiveCat(fetchedCats[0].id);
          }
        } else {
          setProgramsMenu([]);
        }
      })
      .catch(() => {
        setProgramsMenu([]);
      });
  }, []);

  // FIX: split the single shared ref into three separate refs so outside-click
  // detection can correctly check the desktop trigger, the mobile trigger, and
  // the dropdown panel independently. Previously both the <nav> and the
  // ProgramDropdown wrapper used the SAME `dropdownRef`, so the later-rendered
  // element (the dropdown wrapper) silently overwrote `dropdownRef.current`,
  // meaning the Programs button was never recognized as "inside" the ref.
  // That caused the mousedown handler to immediately close the menu, and then
  // the click handler right after would toggle it open again — so the dropdown
  // would flicker instead of closing properly.
  const desktopTriggerRef = useRef<HTMLDivElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setFloating(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      const clickedInsideDesktopTrigger =
        desktopTriggerRef.current && desktopTriggerRef.current.contains(target);
      const clickedInsideMobileTrigger =
        mobileTriggerRef.current && mobileTriggerRef.current.contains(target);
      const clickedInsideDropdown =
        dropdownRef.current && dropdownRef.current.contains(target);

      if (
        !clickedInsideDesktopTrigger &&
        !clickedInsideMobileTrigger &&
        !clickedInsideDropdown
      ) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const readStudent = () => {
      const saved = localStorage.getItem("ecampus_student");
      setStudent(saved ? JSON.parse(saved) : null);
    };
    readStudent();
    window.addEventListener("ecampus-auth-change", readStudent);
    return () => window.removeEventListener("ecampus-auth-change", readStudent);
  }, []);

  useEffect(() => {
    const handleOpenSignup = () => setShowSignupModal(true);
    const handleOpenLogin = () => setShowSignupModal(true);
    window.addEventListener("open-signup", handleOpenSignup);
    window.addEventListener("open-login", handleOpenLogin);
    return () => {
      window.removeEventListener("open-signup", handleOpenSignup);
      window.removeEventListener("open-login", handleOpenLogin);
    };
  }, []);

  const profileCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (profileCloseTimer.current) clearTimeout(profileCloseTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!profileMenuOpen) return;

    const handleClickOutsideProfile = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };

    // Stays open after hover; closes on outside click or Escape
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutsideProfile);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutsideProfile);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [profileMenuOpen]);

  const handleLogout = async () => {
    setStudent(null);
    await performLogout("/");
  };

  const requestLogout = () => {
    setProfileMenuOpen(false);
    setShowLogoutConfirm(true);
  };

  const confirmLogout = async () => {
    setShowLogoutConfirm(false);
    await handleLogout();
  };

  const displayName =
    student?.name?.trim().split(" ")[0] ||
    student?.email?.split("@")[0] ||
    "there";
  const studentContact = student?.email || student?.phone || "";

  const toggle = (menu: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveMenu(activeMenu === menu ? null : menu);
    setMobileOpen(false);
    setProfileMenuOpen(false);
  };

  const closeAll = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  // Close the sidebar whenever the route changes (back/forward, programmatic navigation)
  useEffect(() => {
    setMobileOpen(false);
    setProfileMenuOpen(false);
  }, [pathname]);

  // Mouse users get the hover menu; on touch the avatar toggles it
  const lastPointerType = useRef<string>("mouse");

  return (
    <>
      <style>{`
        .custom-scroll {
          scrollbar-width: thin;
          scrollbar-color: #e5e7eb transparent;
        }
        .custom-scroll::-webkit-scrollbar { width: 4px; }
        .custom-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-scroll::-webkit-scrollbar-thumb {
          background-color: #e5e7eb;
          border-radius: 99px;
        }
        .custom-scroll::-webkit-scrollbar-thumb:hover {
          background-color: #d1d5db;
        }
      `}</style>

      {/* <header className="fixed top-0 left-0 right-0 z-[65] bg-white">   30 aug */}
      <header
        className={`fixed top-0 left-0 right-0 z-[65] bg-white border-b border-gray-200 transition-transform duration-300 ${
          lpHeaderHidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left side: Hamburger (mobile only) + Logo */}
            {/* CHANGED: Hamburger button moved here, to the left of the logo, mobile-only */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                className={`${hideNavLinks ? "hidden" : "md:hidden"} p-2 text-gray-800 relative w-10 h-10 flex items-center justify-center`}
                onClick={() => {
                  setActiveMenu(null);
                  setProfileMenuOpen(false);
                  setMobileOpen((prev) => !prev);
                }}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                <div className="flex flex-col gap-[6px] w-6">
                  {/* Line 1 */}
                  <span
                    className={`h-[2.5px] bg-gray-800 rounded-full transition-all duration-3000 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)] ${
                      mobileOpen
                        ? "w-full translate-y-[6.4px] rotate-45"
                        : "w-full translate-y-0 rotate-0"
                    }`}
                  />
                  {/* Line 2 */}
                  <span
                    className={`h-[2.5px] bg-gray-800 rounded-full transition-all duration-3000 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)] ${
                      mobileOpen ? "w-[85%] opacity-0" : "w-[85%] opacity-100"
                    }`}
                  />
                  {/* Line 3 */}
                  <span
                    className={`h-[2.5px] bg-gray-800 rounded-full transition-all duration-3000 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)] ${
                      mobileOpen
                        ? "w-full -translate-y-[6.4px] -rotate-45"
                        : "w-[65%] translate-y-0 rotate-0"
                    }`}
                  />
                </div>
              </button>

              {/* Landing pages (/lp/...) show the university's co-branded banner instead of the eCampus logo */}
              {!isLandingPage && (
              <Link
                href="/"
                className="flex items-center gap-2 flex-shrink-0 group"
                onClick={closeAll}
              >
                {/* Slightly narrower on phones so Programs + Sign Up fit beside it */}
                <div className="relative w-[100px] min-[400px]:w-28 sm:w-32 h-16 cursor-pointer">
                  <Image
                    src="/image/logo.png"
                    alt="Logo"
                    fill
                    sizes="128px"
                    className="object-contain  transition-transform duration-300 group-hover:scale-105"
                    priority
                  />
                </div>
              </Link>
              )}
              {isGlaLanding && (
                <div className="flex-shrink-0">
                  <Image
                    src={GLA_BRAND_BANNER.src}
                    alt={GLA_BRAND_BANNER.alt}
                    width={GLA_BRAND_BANNER.width}
                    height={GLA_BRAND_BANNER.height}
                    priority
                    sizes="(min-width: 640px) 260px, 180px"
                    className="h-auto w-[180px] sm:w-[260px]"
                  />
                </div>
              )}
              {uniLandingLogo && (
                <CroppedLogo logo={uniLandingLogo} priority className="h-14 sm:h-[60px]" />
              )}
            </div>

            {/* Desktop Navigation */}
            <nav
              className={`hidden items-center gap-1 ${hideNavLinks ? "" : "md:flex"}`}
              ref={desktopTriggerRef}
            >
              {programsMenu.length > 0 && (
                <button
                  onClick={(e) => toggle("program", e)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[15px] font-medium transition-all duration-200 ${
                    activeMenu !== "program"
                      ? "bg-[#FFF5F5] text-red-600 border-[#FDE2E2]"
                      : "bg-white text-gray-600 border-gray-300"
                  }`}
                >
                  Programs
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      activeMenu === "program" ? "rotate-180" : "rotate-0"
                    } ${
                      activeMenu !== "program" ? "text-red-600" : "text-gray-600"
                    }`}
                  />
                </button>
              )}

              {headerNavLinks.map((link, i) => (
                <MenuLink
                  key={link.id || `${link.href}-${i}`}
                  link={link}
                  onClick={closeAll}
                  ariaCurrent={isPathActive(link.href, pathname)}
                  className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${
                    isPathActive(link.href, pathname)
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </MenuLink>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Landing pages: call button */}
              {isLandingPage && (
                <a
                  href="tel:18001231570"
                  aria-label="Call 1800-123-1570"
                  className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-red-200 bg-red-50 py-1 pl-1 pr-2.5 text-[12px] font-bold text-red-700 transition-colors duration-200 hover:border-red-600 hover:bg-red-600 hover:text-white sm:gap-2 sm:pr-3.5 sm:text-sm"
                >
                  <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white transition-colors group-hover:bg-white group-hover:text-red-600 sm:h-8 sm:w-8">
                    <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-red-500/40 [animation-duration:2.2s]" />
                    <Phone className="relative h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                  <span className="whitespace-nowrap">1800-123-1570</span>
                </a>
              )}
              {/* Account menu — hidden on all partner pages */}
              {isPartnersPage ? null : student ? (
                <div
                  ref={profileMenuRef}
                  className={`relative ${isLandingPage ? "hidden sm:block" : "block max-sm:order-last"}`}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    if (profileCloseTimer.current) clearTimeout(profileCloseTimer.current);
                    setProfileMenuOpen(true);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== "mouse") return;
                    // Stays open while the pointer is over the menu; closes 1s after it leaves
                    if (profileCloseTimer.current) clearTimeout(profileCloseTimer.current);
                    profileCloseTimer.current = setTimeout(() => setProfileMenuOpen(false), 1000);
                  }}
                >
                  <button
                    type="button"
                    onPointerDown={(e) => {
                      lastPointerType.current = e.pointerType;
                    }}
                    onClick={() => {
                      setMobileOpen(false);
                      setActiveMenu(null);
                      setProfileMenuOpen((prev) =>
                        lastPointerType.current === "mouse" ? true : !prev,
                      );
                    }}
                    aria-haspopup="menu"
                    aria-expanded={profileMenuOpen}
                    aria-label={`Account menu for ${displayName}`}
                    className={`flex items-center gap-2 rounded-full border transition-all p-0.5 sm:px-3 sm:py-1.5 ${
                      profileMenuOpen
                        ? "border-gray-300 bg-gray-100 ring-2 ring-gray-100 sm:ring-0 sm:border-gray-200"
                        : "border-gray-200 bg-gray-50 hover:bg-gray-100"
                    }`}
                  >
                    {/* Phones: same user icon as the desktop pill */}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white sm:hidden">
                      <UserCircle className="h-5 w-5 text-indigo-600" strokeWidth={1.9} />
                    </span>
                    {/* sm+: original pill */}
                    <UserCircle className="hidden w-4 h-4 text-indigo-600 sm:block" />
                    <span className="hidden text-sm font-semibold text-gray-900 sm:inline">
                      Hi, {displayName}
                    </span>
                    <ChevronDown
                      className={`hidden w-3.5 h-3.5 text-gray-400 transition-transform sm:block ${
                        profileMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {profileMenuOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: -6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute right-0 top-full z-50 mt-2 w-64 origin-top-right overflow-hidden rounded-2xl border border-gray-100 bg-white py-1.5 shadow-xl shadow-gray-900/10 sm:mt-1 sm:w-44 sm:rounded-xl sm:shadow-lg"
                      >
                        {/* Identity — phones only (desktop already shows it in the pill) */}
                        <div className="mx-1.5 mb-1 flex items-center gap-3 rounded-xl bg-gray-50 px-3 py-2.5 sm:hidden">
                          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-indigo-100 bg-white">
                            <UserCircle className="h-6 w-6 text-indigo-600" strokeWidth={1.8} />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-gray-900">
                              Hi, {displayName}
                            </p>
                            {studentContact && (
                              <p className="truncate text-xs text-gray-500">{studentContact}</p>
                            )}
                          </div>
                        </div>
                        <Link
                          href="/dashboard"
                          role="menuitem"
                          onClick={() => setProfileMenuOpen(false)}
                          className="mx-1.5 flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 sm:mx-0 sm:gap-2 sm:rounded-none sm:px-3.5 sm:py-2 sm:font-normal"
                        >
                          <UserCircle className="w-4 h-4 text-gray-400" />
                          Profile
                        </Link>
                        <div className="mx-3 my-1 h-px bg-gray-100 sm:hidden" />
                        <button
                          type="button"
                          role="menuitem"
                          onClick={requestLogout}
                          className="mx-1.5 flex w-[calc(100%-0.75rem)] items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50 sm:mx-0 sm:w-full sm:gap-2 sm:rounded-none sm:px-3.5 sm:py-2 sm:font-normal"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                // Sign Up sits in the header on phones too (same as desktop). Landing pages keep
                // their call button on phones, so their "Apply Now" stays sm+ only.
                <div className={`${isLandingPage ? "hidden sm:flex" : "flex"} items-center`}>
                  <Button
                    size="sm"
                    onClick={() =>
                      // Landing pages: "Apply Now" opens the page's Apply form popup (handled in DbaGiftButton,
                      // which sits inside the page's form provider so the popup gets the page's course list)
                      isLandingPage
                        ? window.dispatchEvent(new CustomEvent("lp-open-apply"))
                        : setShowSignupModal(true)
                    }
                    className="relative group overflow-hidden rounded-full h-8 px-3.5 sm:h-9 sm:px-5 py-2 text-xs font-bold text-white tracking-wide bg-gradient-to-r from-red-600 via-[rgb(var(--c-brand))] to-rose-600 hover:from-red-700 hover:via-red-600 hover:to-rose-700 shadow-[0_4px_16px_rgb(var(--c-brand)/0.35)] hover:shadow-[0_6px_22px_rgb(var(--c-brand)/0.5)] border border-red-400/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                  >
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span className="whitespace-nowrap">{isLandingPage ? "Apply Now" : "Sign Up"}</span>
                      <ArrowRight className="hidden min-[400px]:block w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                  </Button>
                </div>
              )}

              {/* Mobile Programs button - direct button, same style as desktop */}
              {!hideNavLinks && programsMenu.length > 0 && (
                <button
                  ref={mobileTriggerRef}
                  onClick={(e) => toggle("program", e)}
                  className={`md:hidden inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border text-[13px] sm:text-sm font-medium transition-all duration-200 ${
                    activeMenu !== "program"
                      ? "bg-[#FFF5F5] text-red-600 border-[#FDE2E2]"
                      : "bg-white text-gray-600 border-gray-300"
                  }`}
                >
                  Programs
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      activeMenu === "program" ? "rotate-180" : "rotate-0"
                    } ${
                      activeMenu !== "program" ? "text-red-600" : "text-gray-600"
                    }`}
                  />
                </button>
              )}

              {/* REMOVED: Hamburger button used to be here on the right side.
                  It has been moved to the top-left, next to the logo. */}
            </div>
          </div>
        </div>
      </header>

      {/* Program dropdown - shared between desktop button and mobile button */}
      <ProgramDropdown
        open={activeMenu === "program"}
        onClose={closeAll}
        dropdownRef={dropdownRef}
        categories={programsMenu}
        activeCat={activeCat}
        setActiveCat={setActiveCat}
      />

      {/* Mobile Drawer */}
      <MobileDrawer
        open={mobileOpen}
        onClose={closeAll}
        pathname={pathname}
        navLinks={headerNavLinks}
        hasPrograms={programsMenu.length > 0}
        onOpenPrograms={() => {
          setMobileOpen(false);
          setProfileMenuOpen(false);
          setActiveMenu("program");
        }}
        isLoggedIn={Boolean(student)}
        onSignup={() => setShowSignupModal(true)}
      />

      {/* Bottom Navigation Bar — turned off for now; its links live in the mobile sidebar.
          To bring it back, uncomment the line below and the default import at the top. */}
      {/* <BottomNav /> */}

      {/* Unified Signup / Login Modal */}
      {signupRequested && (
        <SignupModal
          isOpen={showSignupModal}
          onClose={() => setShowSignupModal(false)}
        />
      )}

      {/* Logout confirmation */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
              onClick={() => setShowLogoutConfirm(false)}
            />
            <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 10 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-white p-7 text-center shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Decorative glow */}
                <div className="pointer-events-none absolute -top-16 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-red-100 blur-2xl" />

                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.08, type: "spring", stiffness: 400, damping: 18 }}
                  className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 ring-8 ring-red-50/60"
                >
                  <LogOut className="h-7 w-7 text-red-600" />
                </motion.div>

                <h3 className="relative mt-5 text-xl font-bold text-gray-900">
                  Log out?
                </h3>
                <p className="relative mt-1.5 text-sm leading-relaxed text-gray-500">
                  Do you want to logout of your eCampus account?
                </p>

                <div className="relative mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowLogoutConfirm(false)}
                    className="flex-1 rounded-full border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 transition-all hover:border-gray-300 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={confirmLogout}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-red-600 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-600/25 transition-all hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/30"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Yes, Logout
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
