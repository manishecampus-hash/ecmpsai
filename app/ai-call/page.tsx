import type { Metadata } from "next";
import { GraduationCap, Sparkles, Scale, Briefcase, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Talk to our AI Counsellor | eCampus",
  description:
    "Speak with the eCampus AI counsellor for instant, free guidance on online degrees, universities, fees and careers.",
};

/** Example questions floating around the agent (large screens only) */
const PROMPTS = [
  { icon: GraduationCap, text: "Which online MBA suits me?", pos: "left-[4%] top-[14%]", delay: "0s" },
  { icon: Scale, text: "Compare fees & EMI options", pos: "left-[1%] bottom-[20%]", delay: "-2s" },
  { icon: ShieldCheck, text: "Is the degree UGC-entitled?", pos: "right-[4%] top-[18%]", delay: "-1s" },
  { icon: Briefcase, text: "Careers after an online BCA", pos: "right-[1%] bottom-[16%]", delay: "-3s" },
];

/** Equaliser bar delays (s) */
const BARS = [0, -0.4, -0.8, -0.2, -0.6, -1, -0.3, -0.7, -0.1];

const CSS = `
  @keyframes ai-spin { to { transform: rotate(360deg) } }
  @keyframes ai-eq { 0%,100% { transform: scaleY(.25) } 50% { transform: scaleY(1) } }
  @keyframes ai-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-10px) } }
  @keyframes ai-halo { 0% { transform: scale(.92); opacity: .6 } 100% { transform: scale(1.35); opacity: 0 } }
  .ai-ring {
    background: conic-gradient(from 0deg, transparent 0deg, rgba(239,68,68,.95) 70deg, transparent 150deg,
      transparent 200deg, rgba(244,63,94,.75) 280deg, transparent 360deg);
    -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 2px));
            mask: radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 2px));
    animation: ai-spin 9s linear infinite;
  }
  .ai-orbit { animation: ai-spin 16s linear infinite reverse; }
  .ai-halo { animation: ai-halo 3.2s ease-out infinite; }
  .ai-eq { transform-origin: bottom; animation: ai-eq 1.1s ease-in-out infinite; }
  .ai-float { animation: ai-float 6s ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) {
    .ai-ring, .ai-orbit, .ai-halo, .ai-eq, .ai-float { animation: none; }
  }
`;

// UI only — a fixed-size call screen. The agent goes in #ai-agent-slot (centre of the rings).
export default function AiCallPage() {
  return (
    <section className="relative isolate flex h-[calc(100dvh-4rem)] flex-col overflow-hidden bg-[#fbfbfd] px-3 pb-5 pt-5 sm:px-6 md:pb-8 md:pt-7">
      <style>{CSS}</style>

      {/* Backdrop: soft brand glows + fading grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.045)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/[0.10] blur-[130px]" />
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-rose-300/30 blur-[120px]" />
        <div className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-orange-200/40 blur-[120px]" />
      </div>

      <div className="mx-auto flex h-full w-full max-w-6xl flex-col">
        {/* Header */}
        <header className="shrink-0 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-700 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            AI Counsellor · Online
          </span>
          <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-[42px]">
            Talk to our{" "}
            <span className="bg-gradient-to-r from-red-500 via-rose-500 to-orange-500 bg-clip-text text-transparent">
              AI Counsellor
            </span>
          </h1>
          <p className="mx-auto mt-2 hidden max-w-xl text-[15px] leading-relaxed text-slate-500 sm:block">
            Ask anything about online degrees, universities, fees and careers — just speak, and get answers instantly.
          </p>
        </header>

        {/* Stage */}
        <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center">
          {/* Floating example prompts (desktop) */}
          {PROMPTS.map(({ icon: Icon, text, pos, delay }) => (
            <div
              key={text}
              className={`ai-float absolute hidden items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 text-[13px] font-semibold text-slate-700 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.25)] backdrop-blur-md lg:flex ${pos}`}
              style={{ animationDelay: delay }}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-red-500 ring-1 ring-inset ring-red-100">
                <Icon className="h-3.5 w-3.5" />
              </span>
              {text}
            </div>
          ))}

          {/* Agent frame */}
          <div className="relative flex aspect-square h-[min(42dvh,320px)] items-center justify-center sm:h-[min(46dvh,350px)]">
            <span aria-hidden className="ai-halo absolute inset-0 rounded-full border border-red-400/50" />
            <span aria-hidden className="ai-halo absolute inset-0 rounded-full border border-red-400/40 [animation-delay:1.6s]" />
            <span aria-hidden className="absolute -inset-7 rounded-full border border-slate-200" />
            <span aria-hidden className="absolute -inset-16 hidden rounded-full border border-dashed border-slate-200/80 sm:block" />
            <span aria-hidden className="absolute inset-6 rounded-full bg-red-400/25 blur-3xl" />
            <span aria-hidden className="ai-ring absolute inset-0 rounded-full" />
            <span aria-hidden className="ai-orbit absolute -inset-7">
              <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500 shadow-[0_0_12px_3px_rgba(239,68,68,0.5)]" />
            </span>

            {/* ▼ AGENT SLOT — add the ElevenLabs agent inside this div ▼ */}
            <div
              id="ai-agent-slot"
              className="relative z-10 flex h-[84%] w-[84%] items-center justify-center rounded-full border border-white bg-[radial-gradient(circle_at_50%_30%,#ffffff,#fff7f7_70%)] shadow-[0_24px_60px_-24px_rgba(239,68,68,0.45),inset_0_0_0_1px_rgba(254,202,202,0.6)]"
            />
            {/* ▲ AGENT SLOT ▲ */}
          </div>

          {/* Status */}
          <div className="mt-8 flex flex-col items-center gap-2.5 sm:mt-10">
            <div aria-hidden className="flex h-6 items-end gap-[3px]">
              {BARS.map((d, i) => (
                <span
                  key={i}
                  className="ai-eq h-full w-[3px] rounded-full bg-gradient-to-t from-red-500 to-rose-300"
                  style={{ animationDelay: `${d}s` }}
                />
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600">
              <Sparkles className="h-3.5 w-3.5 text-red-500" />
              Ready when you are — tap to start talking
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
