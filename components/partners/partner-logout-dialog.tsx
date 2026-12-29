"use client";

import * as AlertDialog from "@radix-ui/react-alert-dialog";
import { LogOut } from "lucide-react";
import { partnerPrimaryBtn, partnerSecondaryBtn } from "@/components/partners/partner-ui";
import { cn } from "@/lib/utils";

const fade =
  "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0";

/** Asks before logging out, in the same way as the main website. */
export function PartnerLogoutDialog({
  open,
  onOpenChange,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className={cn("fixed inset-0 z-[80] bg-slate-900/50 backdrop-blur-sm", fade)} />
        <AlertDialog.Content
          className={cn(
            "fixed left-1/2 top-1/2 z-[80] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 text-center shadow-[0_30px_60px_-20px_rgba(15,23,42,0.45)] sm:p-7",
            fade,
            "data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95"
          )}
        >
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
            <LogOut className="h-6 w-6" />
          </span>
          <AlertDialog.Title className="mt-4 text-xl font-bold text-slate-900">Log out?</AlertDialog.Title>
          <AlertDialog.Description className="mt-1.5 text-sm leading-relaxed text-slate-600">
            You will need your mobile number and a new OTP to sign in again.
          </AlertDialog.Description>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <AlertDialog.Cancel className={cn(partnerSecondaryBtn, "h-11")}>Cancel</AlertDialog.Cancel>
            <AlertDialog.Action onClick={onConfirm} className={cn(partnerPrimaryBtn, "h-11")}>
              Yes, Log Out
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
