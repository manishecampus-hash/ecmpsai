"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import InviteOfferModal from "./invite-offer-modal";
import GiftFab from "../spin-wheel/gift-fab";

// Set before navigating so the Invite & Earn page skips its popup and goes straight to the form
export const REFER_INTENT_KEY = "ecampus_invite_refer";

/** The animated gift icon in the top bar — the same button on every dashboard page and on Invite & Earn */
export function InviteGiftButton({ onClick }: { onClick: () => void }) {
  return <GiftFab inline title="Invite & Earn" ariaLabel="Open Invite and Earn offer" onClick={onClick} />;
}

// Top bar button on every dashboard page: opens the offer popup, and "Refer a friend" goes to the form
export default function InviteEarnButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <InviteGiftButton onClick={() => setOpen(true)} />
      {/* Portalled so the sticky top bar can't affect the popup's position */}
      {mounted &&
        createPortal(
          <InviteOfferModal
            open={open}
            onClose={() => setOpen(false)}
            onRefer={() => {
              setOpen(false);
              try {
                sessionStorage.setItem(REFER_INTENT_KEY, "1");
              } catch {
                // Storage unavailable — the page simply opens with its popup.
              }
              router.push("/dashboard/invite-earn");
            }}
          />,
          document.body,
        )}
    </>
  );
}
