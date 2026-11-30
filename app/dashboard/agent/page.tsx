"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAgent } from "../components/agent/agent-shell";

// Old link to the agent: opens it beside the dashboard (work mode) and shows the Overview next to it
export default function AgentPage() {
  const agent = useAgent();
  const router = useRouter();

  useEffect(() => {
    // ?mode=work (About page's AI Agent section): open in Work mode, and start on ?q= if given.
    // Without it, behaves as before.
    const params = new URLSearchParams(window.location.search);
    if (params.get("mode") === "work") {
      const q = params.get("q")?.trim();
      if (q) agent?.startWork(q);
      else agent?.setMode("work");
    }
    agent?.setOpen(true);
    router.replace("/dashboard");
    // Runs once on arrival
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
