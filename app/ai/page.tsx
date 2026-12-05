import { permanentRedirect } from "next/navigation";

// The AI call page moved to /ai-call — keep old /ai links working.
export default function AiRedirect() {
  permanentRedirect("/ai-call");
}
