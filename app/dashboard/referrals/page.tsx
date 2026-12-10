"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ListChecks, Users } from "lucide-react";
import Sidebar from "../components/sidebar";
import Topbar from "../components/topbar";
import { fadeUp } from "../components/motion";
import InvitedFriendsList from "../components/invite-earn/invited-friends-list";
import ReferralStatusCard from "../components/invite-earn/referral-status-card";
import CountUp from "../components/invite-earn/count-up";
import { readReferrals, type Referral } from "../components/invite-earn/referral-store";
import type { StudentProfile } from "../types";

// The progress panel sits beside the list from xl up and below it on smaller screens
function useIsWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return wide;
}

const PANEL_EASE = [0.22, 1, 0.36, 1] as const;

// Shown in the right column until a friend is opened
function PickFriendHint({ hasFriends }: { hasFriends: boolean }) {
  return (
    <section className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-white/60 px-6 py-10 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-white text-gray-700 shadow-sm">
        <ListChecks className="h-5 w-5" aria-hidden />
      </span>
      <p className="mt-3 text-sm font-semibold text-gray-900">Referral progress</p>
      <p className="mt-1 max-w-[260px] text-xs leading-relaxed text-gray-500">
        {hasFriends
          ? "Tap “View progress” on any friend to follow each step, from the counselor call to your payout."
          : "Once you invite a friend, you can follow every step of their admission here."}
      </p>
    </section>
  );
}

export default function ReferralsPage() {
  const [student, setStudent] = useState<StudentProfile>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);
  const wide = useIsWide();

  useEffect(() => {
    const saved = localStorage.getItem("ecampus_student");
    if (saved) setStudent(JSON.parse(saved));
    setReferrals(readReferrals());
    setLoaded(true);
  }, []);

  const selected = referrals.find((r) => r.id === selectedId) ?? null;

  // On smaller screens the panel opens below the list, so bring it into view
  useEffect(() => {
    if (!selectedId || wide) return;
    const t = window.setTimeout(() => statusRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    return () => window.clearTimeout(t);
  }, [selectedId, wide]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex h-screen overflow-hidden bg-[#f9fafb]">
        <Sidebar mobileOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <Topbar student={student} onOpenMobileMenu={() => setMobileMenuOpen(true)} />

          <main className="min-w-0 flex-1 overflow-y-auto p-4 pb-28 sm:p-6 sm:pb-24">
            <div className="mx-auto max-w-[1280px] space-y-4">
              {/* Page header */}
              <motion.div {...fadeUp(0)} className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">My Referrals</h1>
                  <p className="mt-1 text-sm text-gray-500">Everyone you&apos;ve invited, and where each referral stands.</p>
                </div>
                {/* Referral counter */}
                <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-2.5 shadow-sm">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                    <Users className="h-[18px] w-[18px]" aria-hidden />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Total Referrals</p>
                    <p className="text-xl font-bold text-gray-900">
                      <CountUp value={loaded ? referrals.length : 0} />
                    </p>
                  </div>
                </div>
              </motion.div>

              {loaded && (
                <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-0">
                  <motion.div {...fadeUp(0.08)} className="min-w-0 flex-1">
                    <InvitedFriendsList referrals={referrals} selectedId={selected?.id ?? null} onSelect={setSelectedId} />
                  </motion.div>

                  {/* Right column: a hint until a friend is opened, then that friend's progress */}
                  <AnimatePresence initial={false} mode="popLayout">
                    {selected ? (
                      <motion.div
                        key="referral-status"
                        ref={statusRef}
                        initial={wide ? { opacity: 0, x: 48 } : { opacity: 0, y: 28, scale: 0.97 }}
                        animate={wide ? { opacity: 1, x: 0 } : { opacity: 1, y: 0, scale: 1 }}
                        exit={wide ? { opacity: 0, x: 48 } : { opacity: 0, y: 20, scale: 0.97 }}
                        transition={{ duration: 0.45, ease: PANEL_EASE }}
                        className="min-w-0 flex-shrink-0 scroll-mt-4 xl:sticky xl:top-0 xl:w-[440px] xl:pl-5"
                      >
                        <ReferralStatusCard selected={selected} onClose={() => setSelectedId(null)} />
                      </motion.div>
                    ) : (
                      wide && (
                        <motion.div
                          key="pick-hint"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0, transition: { duration: 0.12 } }}
                          className="flex-shrink-0 xl:sticky xl:top-0 xl:w-[440px] xl:pl-5"
                        >
                          <PickFriendHint hasFriends={referrals.length > 0} />
                        </motion.div>
                      )
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
