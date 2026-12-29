"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  clearPartnerSession,
  getPartnerToken,
  partnerRequest,
  savePartner,
  type Partner,
} from "@/lib/partner-api";
import { getPartnerPath } from "@/lib/partner-routes";

interface PartnerContextValue {
  /** null until the signed-in partner has loaded */
  partner: Partner | null;
  updatePartner: (partner: Partner) => void;
  logout: () => void;
}

const PartnerContext = createContext<PartnerContextValue | null>(null);

/** Loads the signed-in partner once for the whole portal, and sends signed-out visitors to login. */
export function PartnerProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [partner, setPartner] = useState<Partner | null>(null);

  const updatePartner = useCallback((next: Partner) => {
    setPartner(next);
    savePartner(next);
  }, []);

  const logout = useCallback(() => {
    clearPartnerSession();
    router.push(getPartnerPath("/login"));
  }, [router]);

  // Refreshed in the background on each section change, so newly assigned universities show up
  useEffect(() => {
    if (!getPartnerToken()) {
      router.replace(getPartnerPath("/login"));
      return;
    }
    let active = true;
    partnerRequest<{ partner: Partner }>("/me")
      .then((data) => {
        if (active) updatePartner(data.partner);
      })
      .catch(() => {
        if (!active) return;
        clearPartnerSession();
        router.replace(getPartnerPath("/login"));
      });
    return () => {
      active = false;
    };
  }, [pathname, router, updatePartner]);

  const value = useMemo(
    () => ({ partner, updatePartner, logout }),
    [partner, updatePartner, logout]
  );

  return <PartnerContext.Provider value={value}>{children}</PartnerContext.Provider>;
}

export function usePartnerSession() {
  const context = useContext(PartnerContext);
  if (!context) throw new Error("usePartnerSession must be used inside PartnerProvider");
  return context;
}

/** The signed-in partner. For portal pages, which PartnerShell renders only after it has loaded. */
export function usePartner(): Partner {
  const { partner } = usePartnerSession();
  if (!partner) throw new Error("usePartner must be used inside PartnerShell");
  return partner;
}
