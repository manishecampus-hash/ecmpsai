"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import { ShareDialog } from "@/app/search/components/chat-dialogs";

// "Share" button for the Refer & Earn page: opens the WhatsApp / X / LinkedIn + copy-link popup with this page's link
export default function SharePageButton({ path = "/invite-and-earn", title = "Share Refer & Earn" }: { path?: string; title?: string }) {
  const [url, setUrl] = useState<string | null>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => setUrl(`${window.location.origin}${path}`)}
        aria-haspopup="dialog"
        className="group inline-flex h-10 items-center gap-2 rounded-full border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-800 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 active:scale-[0.98]"
      >
        <Share2 className="h-4 w-4 text-red-600 transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110" aria-hidden />
        Share
      </button>
      <ShareDialog url={url} onClose={() => setUrl(null)} title={title} autoClose />
    </>
  );
}
