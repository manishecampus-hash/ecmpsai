"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

interface FloatingWhatsAppProps {
  phoneNumber?: string;
  message?: string;
}

export function FloatingWhatsApp({
  phoneNumber = "919873794789",
  message = "Hi! I would like to get more information about online university programs.",
}: FloatingWhatsAppProps) {
  const [hasCourseBar, setHasCourseBar] = useState(false);
  const pathname = usePathname();
  const aboveComposer = pathname === "/search" || pathname === "/dashboard/mychat";
  // No mobile bottom bar on the auth pages, so the button can sit in the corner
  const isAuthPage = pathname === "/signup" || pathname === "/login" || pathname === "/verify-phone";
  // Landing pages have no mobile bottom bar either — sit level with the gift button (bottom-left, bottom-5 / sm:bottom-6)
  const isLandingPage = pathname?.startsWith("/lp/") ?? false;

  useEffect(() => {
    const handleToggle = (e: any) => {
      setHasCourseBar(Boolean(e.detail?.isVisible));
    };
    window.addEventListener("course-popup-toggle", handleToggle);

    if (typeof document !== "undefined") {
      setHasCourseBar(document.body.classList.contains("course-popup-active"));
    }

    return () => window.removeEventListener("course-popup-toggle", handleToggle);
  }, []);

  // Clean the phone number (remove any non-digit characters)
  const cleanNumber = phoneNumber.replace(/\D/g, "");

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${cleanNumber}${message ? `?text=${encodedMessage}` : ""}`;

  // When course bar is active on mobile, lift WhatsApp smoothly above it with generous clearance
  const bottomPositionClass = aboveComposer
    ? pathname === "/search"
      ? "bottom-[120px] md:bottom-[112px]"
      : "bottom-[196px] md:bottom-[112px]"
    : isLandingPage
      ? "bottom-5 sm:bottom-6"
    : isAuthPage
      ? "bottom-4 md:bottom-6"
      : hasCourseBar
        ? "bottom-[88px] md:bottom-6"
        // Was "bottom-20 md:bottom-6" to clear the mobile bottom nav — restore if that bar comes back
        : "bottom-5 md:bottom-6";

  return (
    <div
      data-floating-whatsapp
      // Browser extensions / injected widgets add inline margin-bottom & max-height to fixed
      // bottom-right elements before React hydrates; the component sets no style itself.
      suppressHydrationWarning
      className={`fixed ${bottomPositionClass} ${
        // The phone AI chat is full screen — the button would sit on top of the message box.
        // The AI call page (/ai-call) is a fixed-size call screen — the button would cover its controls.
        pathname === "/search" ? "max-md:hidden" : pathname === "/ai-call" ? "hidden" : ""
      } right-3 sm:right-6 z-50 flex items-center gap-3 font-sans select-none pointer-events-auto transition-all duration-300 ease-out`}
    >
      {/* Main WhatsApp Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_25px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-110 hover:shadow-[0_12px_32px_rgba(37,211,102,0.65)] active:scale-95 cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
        aria-label="Chat on WhatsApp"
      >
        {/* Soft pulsing aura */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-35 blur-xs animate-pulse -z-10 group-hover:opacity-60 transition-opacity"></span>

        {/* Crisp Official WhatsApp SVG Icon */}
        <svg
          className="h-6 w-6 sm:h-7.5 sm:w-7.5 fill-current transition-transform duration-300 group-hover:scale-105"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>

        {/* Small Mobile badge dot */}
        <span className="md:hidden absolute top-0.5 right-0.5 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-300 border-2 border-[#25D366]"></span>
        </span>
      </a>
    </div>
  );
}
