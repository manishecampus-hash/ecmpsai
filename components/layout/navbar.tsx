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

import { useState, useEffect, useRef, type ComponentType } from "react";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedDrawer from "@/components/AnimatedDrawer";
import BottomNav from "../BottomNav";
import { performLogout } from "@/components/auth/auth-context";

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
  email: string;
};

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

// Mobile menu: Programs is a direct button (not inside this drawer anymore)
function MobileDrawer({
  open,
  onClose,
  student,
  displayName,
  onLogout,
  onSignup,
  pathname,
  navLinks,
}: {
  open: boolean;
  onClose: () => void;
  student: any;
  displayName: string | undefined;
  onLogout: () => void;
  onSignup: () => void;
  pathname: string;
  navLinks: any[];
}) {
  const isActive = (href: string) => {
    const basePath = href.split("?")[0];
    return pathname === basePath || pathname.startsWith(basePath);
  };
  const mobileLinkIcons: Record<string, React.ElementType> = {
    "/universities": Building2,
    "/contact-us": Phone,
  };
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

  return (
    <AnimatedDrawer
      open={open}
      onClose={onClose}
      width="w-[85vw] max-w-[340px]"
    >
      <div className="px-4 pt-4 pb-6 space-y-1.5">
        {/* Navigation section */}
        {navLinks
          .filter(
            (link) =>
              !["/discover", "/compare", "/apply", "/lms", "/study"].includes(
                link.href,
              ),
          )
          .map((link) => {
            const Icon = mobileLinkIcons[link.href];
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-full text-[15px] font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-gray-100 text-gray-900"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {Icon && (
                  <Icon
                    size={18}
                    strokeWidth={1.8}
                    className="text-gray-500 flex-shrink-0"
                  />
                )}
                {link.label}
              </Link>
            );
          })}

        {/* Auth section */}
        <div className="mt-4 border-t border-gray-200 pt-4">
          {student ? (
            <>
              <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-gray-200 bg-gray-50 mb-2">
                <UserCircle className="w-4 h-4 text-indigo-600" />
                <span className="text-sm font-semibold text-gray-900">
                  Hi, {displayName}
                </span>
              </div>
              <Link href="/dashboard" onClick={onClose}>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-gray-700"
                >
                  <UserCircle className="w-4 h-4 mr-2" />
                  Profile
                </Button>
              </Link>
              <Button
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                variant="ghost"
                className="w-full justify-start text-red-600 hover:text-red-700"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </>
          ) : (
            <div className="flex items-center">
              <Button
                className="w-full relative group overflow-hidden rounded-full py-2.5 text-xs font-bold text-white tracking-wide bg-gradient-to-r from-red-600 via-[#ee2c3c] to-rose-600 hover:from-red-700 hover:via-red-600 hover:to-rose-700 shadow-[0_4px_16px_rgba(238,44,60,0.3)] hover:shadow-[0_6px_20px_rgba(238,44,60,0.45)] border border-red-400/30 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
                onClick={() => {
                  onSignup();
                  onClose();
                }}
              >
                <span>Sign Up</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Button>
            </div>
          )}
        </div>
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

  const [headerNavLinks, setHeaderNavLinks] = useState<any[]>(DEFAULT_HEADER_NAV_LINKS);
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
          const links = data.items.map((item: any) => ({
            label: item.label,
            href: normalizeUrl(item.url),
            target: item.target
          }));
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

  const isActive = (href: string) => {
    const basePath = href.split("?")[0];
    return pathname === basePath || pathname.startsWith(basePath);
  };

  const displayName =
    student?.name?.split(" ")[0] ?? student?.email?.split("@")[0];

  const toggle = (menu: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveMenu(activeMenu === menu ? null : menu);
    setMobileOpen(false);
  };

  const closeAll = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  // Bottom nav links - first 4 items only
  const bottomNavLinks = headerNavLinks.slice(0, 4);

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
            <div className="flex items-center gap-2">
              <button
                className={`${isLandingPage ? "hidden" : "md:hidden"} p-2 text-gray-800 relative w-10 h-10 flex items-center justify-center`}
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle menu"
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

              <Link
                href="/"
                className="flex items-center gap-2 flex-shrink-0 group"
                onClick={closeAll}
              >
                <div className="relative w-32 h-16 cursor-pointer">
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
            </div>

            {/* Desktop Navigation */}
            <nav
              className={`hidden items-center gap-1 ${isLandingPage ? "" : "md:flex"}`}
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

              {headerNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeAll}
                  className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${
                    isActive(link.href)
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Landing pages: call button */}
              {isLandingPage && (
                <a
                  href="tel:+919355907564"
                  aria-label="Call 93559 07564"
                  className="group inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 py-1 pl-1 pr-3.5 text-[13px] font-bold text-red-700 transition-colors duration-200 hover:border-red-600 hover:bg-red-600 hover:text-white sm:text-sm"
                >
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-red-600 text-white transition-colors group-hover:bg-white group-hover:text-red-600">
                    <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-red-500/40 [animation-duration:2.2s]" />
                    <Phone className="relative h-4 w-4" />
                  </span>
                  <span className="whitespace-nowrap tabular-nums">93559 07564</span>
                </a>
              )}
              {/* Desktop auth */}
              {student ? (
                <div
                  ref={profileMenuRef}
                  className="relative hidden sm:block"
                  onMouseEnter={() => {
                    if (profileCloseTimer.current) clearTimeout(profileCloseTimer.current);
                    setProfileMenuOpen(true);
                  }}
                  onMouseLeave={() => {
                    // Stays open while the pointer is over the menu; closes 1s after it leaves
                    if (profileCloseTimer.current) clearTimeout(profileCloseTimer.current);
                    profileCloseTimer.current = setTimeout(() => setProfileMenuOpen(false), 1000);
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setProfileMenuOpen(true)}
                    className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 transition-colors hover:bg-gray-100"
                  >
                    <UserCircle className="w-4 h-4 text-indigo-600" />
                    <span className="text-sm font-semibold text-gray-900">
                      Hi, {displayName}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-gray-400 transition-transform ${
                        profileMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {profileMenuOpen && (
                    <div className="absolute right-0 top-full mt-1 w-44 rounded-xl border border-gray-100 bg-white py-1.5 shadow-lg z-50">
                      <Link
                        href="/dashboard"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <UserCircle className="w-4 h-4 text-gray-400" />
                        Profile
                      </Link>
                      <button
                        type="button"
                        onClick={requestLogout}
                        className="flex w-full items-center gap-2 px-3.5 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="hidden sm:flex items-center">
                  <Button
                    size="sm"
                    onClick={() =>
                      // Landing pages: "Apply Now" opens the page's Apply form popup (handled in DbaGiftButton,
                      // which sits inside the page's form provider so the popup gets the page's course list)
                      isLandingPage
                        ? window.dispatchEvent(new CustomEvent("lp-open-apply"))
                        : setShowSignupModal(true)
                    }
                    className="relative group overflow-hidden rounded-full px-5 py-2 text-xs font-bold text-white tracking-wide bg-gradient-to-r from-red-600 via-[#ee2c3c] to-rose-600 hover:from-red-700 hover:via-red-600 hover:to-rose-700 shadow-[0_4px_16px_rgba(238,44,60,0.35)] hover:shadow-[0_6px_22px_rgba(238,44,60,0.5)] border border-red-400/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                  >
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{isLandingPage ? "Apply Now" : "Sign Up"}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                  </Button>
                </div>
              )}

              {/* Mobile Programs button - direct button, same style as desktop */}
              {!isLandingPage && programsMenu.length > 0 && (
                <button
                  ref={mobileTriggerRef}
                  onClick={(e) => toggle("program", e)}
                  className={`md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-medium transition-all duration-200 ${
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
        student={student}
        displayName={displayName}
        onLogout={requestLogout}
        onSignup={() => setShowSignupModal(true)}
        pathname={pathname}
        navLinks={headerNavLinks}
      />

      {/* Bottom Navigation Bar - Modern Design */}
      <BottomNav />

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
