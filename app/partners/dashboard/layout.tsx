import type { ReactNode } from "react";
import { PartnerProvider } from "@/components/partners/partner-provider";
import { PartnerShell } from "@/components/partners/partner-shell";

export default function PartnerDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <PartnerProvider>
      <PartnerShell>{children}</PartnerShell>
    </PartnerProvider>
  );
}
