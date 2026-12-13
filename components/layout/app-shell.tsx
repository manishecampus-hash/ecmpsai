"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { isPartnersSubdomain } from "@/lib/partner-routes";

// Dashboard & Partner Portal have their own sidebar/topbar shell — skip the marketing navbar there.
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [onPartnersSubdomain, setOnPartnersSubdomain] = useState(false);

  useEffect(() => {
    setOnPartnersSubdomain(isPartnersSubdomain());
  }, []);

  const isDashboard = pathname?.startsWith("/dashboard");
  const isPartnerPortal =
    pathname?.startsWith("/partners/dashboard") ||
    pathname?.startsWith("/partners/login") ||
    (onPartnersSubdomain &&
      (pathname?.startsWith("/dashboard") || pathname?.startsWith("/login")));

  // Global interception: open sign-up popup anywhere a user attempts to download/view a brochure if not signed in
  useEffect(() => {
    const handleGlobalBrochureClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Do not intercept if already inside an active auth modal/container
      if (
        target.closest("[data-auth-modal]") ||
        target.closest(".auth-modal") ||
        target.closest("form[action*='auth']")
      ) {
        return;
      }

      // Landing pages (/lp/…) and lead-form brochure buttons collect the lead with the Download Brochure
      // form instead, so they never require sign-up. [data-lead-form] = inside a lead-form popup
      // (its "Download Brochure" submit button); [data-brochure-lead] = buttons that open that popup.
      if (
        window.location.pathname.startsWith("/lp/") ||
        window.location.pathname.startsWith("/partners") ||
        isPartnersSubdomain() ||
        target.closest("[data-lead-form]") ||
        target.closest("[data-brochure-lead]")
      ) {
        return;
      }

      // Check if clicked element or its interactive ancestor relates to brochure download
      const clickable = target.closest("button, a, [role='button']") as HTMLElement | null;
      if (!clickable) return;

      const text = (clickable.innerText || clickable.textContent || "").toLowerCase();
      const href = clickable instanceof HTMLAnchorElement ? (clickable.getAttribute("href") || "").toLowerCase() : "";
      const ariaLabel = (clickable.getAttribute("aria-label") || "").toLowerCase();

      const isBrochureClick =
        text.includes("brochure") ||
        ariaLabel.includes("brochure") ||
        (href.includes("brochure") && !href.startsWith("/brochure-") && !href.endsWith("/brochure-form"));

      if (isBrochureClick) {
        let isAuthenticated = false;
        try {
          const raw = localStorage.getItem("ecampus_student");
          if (raw) {
            const parsed = JSON.parse(raw);
            isAuthenticated = Boolean(parsed && (parsed.id || parsed.phone || parsed.email));
          }
        } catch {}

        if (!isAuthenticated) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          window.dispatchEvent(new CustomEvent("open-signup"));
        }
      }
    };

    document.addEventListener("click", handleGlobalBrochureClick, true);
    return () => {
      document.removeEventListener("click", handleGlobalBrochureClick, true);
    };
  }, []);

  if (isDashboard || isPartnerPortal) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
    </>
  );
}
