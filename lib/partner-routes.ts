"use client";

import { useEffect, useState } from "react";

function formatPartnerPath(subpath: string, isSubdomain: boolean): string {
  const normalized = subpath.startsWith("/") ? subpath : `/${subpath}`;
  if (isSubdomain) {
    return normalized;
  }
  return normalized === "/" ? "/partners" : `/partners${normalized}`;
}

export function isPartnersSubdomain(): boolean {
  if (typeof window === "undefined") return false;
  return window.location.hostname.toLowerCase().startsWith("partners.");
}

export function getPartnerPath(subpath: string): string {
  return formatPartnerPath(subpath, isPartnersSubdomain());
}

export function usePartnerPath(subpath: string): string {
  const [isSubdomain, setIsSubdomain] = useState(false);

  useEffect(() => {
    setIsSubdomain(isPartnersSubdomain());
  }, []);

  return formatPartnerPath(subpath, isSubdomain);
}
