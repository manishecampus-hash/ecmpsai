"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { BookOpen, Briefcase, Lightbulb, Users, X } from "lucide-react";
import ApplyNowModal from "@/components/form/apply-now-modal";
import { AMITY_AUDIENCES, type AmityAnswer, type AmityAudience, type AmityGlow } from "./amity-data";
import { AMITY_IMG } from "../shared/assets";
import { useTabs } from "../shared/use-tabs";

type AudienceId = AmityAudience["id"];

const ICONS = { student: BookOpen, parent: Users, professional: Briefcase, entrepreneur: Lightbulb };
const AUDIENCE_IDS = AMITY_AUDIENCES.map((a) => a.id);

const GLOW: Record<AmityGlow, string> = { yellow: "#ffc907", green: "#2fc24a", blue: "#7098fb", red: "#f5607f" };

/** Sideways position of each bubble (desktop), so the two columns look scattered as on amityonline.com */
const LEFT_SHIFT = ["lg:ml-[13%]", "lg:ml-0", "lg:ml-[6.5%]", "lg:ml-[13%]"];
const RIGHT_SHIFT = ["lg:mr-[22%]", "lg:mr-[12.5%]", "lg:mr-0", "lg:mr-[6.5%]"];

function Bubble({ item, glow, shift, side, onOpen }: { item: AmityAnswer; glow: AmityGlow; shift: string; side: "left" | "right"; onOpen: () => void }) {
  return (
    // Desktop: every bubble sits at the top of a fixed-height row, so rows line up whatever the text length
    <div className={`flex flex-col lg:h-[134px] lg:w-[78%] lg:justify-start lg:[&:nth-child(3)]:h-[112px] ${shift}`}>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={onOpen}
        style={{ boxShadow: `0 0 10px 1px ${GLOW[glow]}` }}
        className="relative w-full rounded-xl bg-white px-5 py-3 text-center text-[14.5px] font-semibold leading-snug text-[#1a325d] transition-transform duration-200 hover:scale-[1.03] lg:px-4 lg:py-4 xl:text-[15.5px]"
      >
        {item.q}
        {/* Speech-bubble tail pointing at the photo */}
        <span aria-hidden className={`absolute top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 rotate-45 bg-white lg:block ${side === "left" ? "-right-1.5" : "-left-1.5"}`} />
      </button>
    </div>
  );
}

/** "Everything You're Wondering About—Answered": questions around a photo; each one opens its answer in a popup */
export function AmityAnswers() {
  const [audienceId, setAudienceId] = useState<AudienceId>("student");
  const [open, setOpen] = useState<AmityAnswer>(AMITY_AUDIENCES[0].questions[0]);
  const [applyOpen, setApplyOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const { tab, panel } = useTabs(AUDIENCE_IDS, audienceId, setAudienceId);

  const audience = AMITY_AUDIENCES.find((a) => a.id === audienceId)!;
  const ratio = audience.width / audience.height;
  const openIndex = audience.questions.indexOf(open);
  // The next three questions of the same audience
  const related = [1, 2, 3].map((n) => audience.questions[(openIndex + n) % audience.questions.length]);

  const show = (item: AmityAnswer) => {
    setOpen(item);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <h2 className="text-[23px] font-bold leading-tight text-[#1a325d] sm:text-[32px]">
        Everything You&rsquo;re Wondering About—<span className="text-[#f5a623]">Answered</span>
      </h2>

      <div className="mt-5 overflow-hidden rounded-[22px] bg-[#dfe6f5] px-3 pt-3 sm:mt-7 sm:px-6 sm:pt-6">
        <div role="tablist" aria-label="I am" className="mx-auto grid max-w-[1010px] grid-cols-2 gap-px overflow-hidden rounded-lg bg-[#cfd8ea] lg:flex">
          {AMITY_AUDIENCES.map((a) => {
            const Icon = ICONS[a.id];
            const active = a.id === audienceId;
            return (
              <button
                key={a.id}
                {...tab(a.id)}
                className={`flex min-h-[48px] flex-auto items-center justify-center gap-2 px-2 text-[13px] font-semibold leading-tight outline-none transition-colors focus-visible:underline sm:text-[15.5px] lg:min-h-[56px] ${
                  active ? "bg-[#1a325d] text-white" : "bg-white text-[#1a325d] hover:bg-[#f1f4fa]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" /> {a.label}
              </button>
            );
          })}
        </div>

        {/* Desktop: one large photo in the middle with the bubbles over it, all sizes in % of the 1160px panel.
            Smaller screens: the bubbles first, the photo below them. */}
        <div {...panel} className="relative mx-auto grid max-w-[1160px] gap-3 pt-6 sm:grid-cols-2 sm:gap-4 lg:block lg:h-[620px] lg:pt-0">
          <div className="order-last flex items-end justify-center sm:col-span-2 lg:absolute lg:bottom-9 lg:left-1/2 lg:aspect-[880/560] lg:w-[76%] lg:-translate-x-1/2">
            <Image
              key={audience.id}
              src={`${AMITY_IMG}/answers/${audience.id}.webp`}
              alt=""
              width={audience.width}
              height={audience.height}
              sizes={`(max-width: 1023px) ${Math.round(Math.min(366, 270 * ratio))}px, ${Math.round(Math.min(880, 560 * ratio))}px`}
              className="h-auto max-h-[270px] w-auto max-w-full object-contain object-bottom lg:h-full lg:max-h-none lg:w-full"
            />
          </div>
          <div className="relative flex flex-col gap-3 sm:gap-4 lg:absolute lg:left-0 lg:top-8 lg:w-[35%] lg:gap-0">
            {audience.questions.slice(0, audience.left.length).map((item, i) => (
              <Bubble key={item.q} item={item} glow={audience.left[i]} shift={LEFT_SHIFT[i]} side="left" onOpen={() => show(item)} />
            ))}
          </div>
          <div className="relative flex flex-col gap-3 sm:gap-4 lg:absolute lg:right-0 lg:top-8 lg:w-[35%] lg:items-end lg:gap-0">
            {audience.questions.slice(audience.left.length).map((item, i) => (
              <Bubble key={item.q} item={item} glow={audience.right[i]} shift={RIGHT_SHIFT[i]} side="right" onOpen={() => show(item)} />
            ))}
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="amity-answer-title"
        // A click on the element itself (not its content) is a click on the backdrop
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[calc(100%-24px)] max-w-[860px] overflow-y-auto rounded-2xl border-2 border-[#ffc907] bg-white p-0 font-sans text-[#1a325d] backdrop:bg-black/50"
      >
        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <h3 id="amity-answer-title" className="text-[17px] font-bold leading-snug">
              {open.q}
            </h3>
            <button type="button" aria-label="Close" onClick={close} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f4fa] transition-colors hover:bg-[#dfe6f5]">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 rounded-xl bg-[#f6f8fb] px-4 py-3 text-[15.5px] leading-[1.6]">
            <p className="text-[#1a325d]">{open.text}</p>
            {open.points && (
              <ul className="mt-1 list-disc pl-8">
                {open.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            {open.after && <p className="mt-1 text-[#1a325d]">{open.after}</p>}
          </div>
          <div className="mt-5 border-t border-[#e4e8ef] pt-4">
            <p className="text-[12.5px] text-[#5b6b88]">You might also have these questions-</p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {related.map((item) => (
                <button key={item.q} type="button" onClick={() => setOpen(item)} className="rounded-lg border border-[#1a325d] px-3.5 py-2 text-left text-[13px] font-semibold transition-colors hover:bg-[#f1f4fa]">
                  {item.q}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3 border-t border-[#e4e8ef] pt-5">
            <button
              type="button"
              onClick={() => {
                close();
                setApplyOpen(true);
              }}
              className="h-10 rounded-lg border border-[#1a325d] bg-[#ffc907] px-5 text-[14px] font-bold transition-colors hover:bg-[#f2bd00]"
            >
              Talk to a Counsellor
            </button>
            <a href="#programs" onClick={close} className="inline-flex h-10 items-center rounded-lg border border-[#1a325d] px-5 text-[14px] font-bold transition-colors hover:bg-[#f1f4fa]">
              Explore Programs
            </a>
          </div>
        </div>
      </dialog>
      <ApplyNowModal isOpen={applyOpen} onClose={() => setApplyOpen(false)} />
    </>
  );
}
