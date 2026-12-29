"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, BadgeCheck, CheckCircle2, GraduationCap, Plus } from "lucide-react";
import { AddLeadModal } from "@/components/partners/add-lead-modal";
import { usePartner } from "@/components/partners/partner-provider";
import { PartnerPage } from "@/components/partners/partner-shell";
import {
  BrandMotif,
  PartnerAvatar,
  UniversityLogo,
  partnerCard,
  partnerPrimaryBtn,
  partnerSecondaryBtn,
} from "@/components/partners/partner-ui";
import { usePartnerPath } from "@/lib/partner-routes";

function AccountStat({ label, value, note }: { label: string; value?: string; note: ReactNode }) {
  return (
    <div className="min-w-0 bg-white px-5 py-4 sm:px-6">
      <dt className="text-[13px] text-slate-600">{label}</dt>
      <dd className="mt-1 truncate text-sm font-semibold tabular-nums text-slate-900" title={value}>
        {value}
      </dd>
      <dd className="mt-1.5 text-xs font-medium text-slate-600">{note}</dd>
    </div>
  );
}

export default function PartnerDashboardPage() {
  const router = useRouter();
  const partner = usePartner();
  const leadsHref = usePartnerPath("/dashboard/leads");
  const profileHref = usePartnerPath("/dashboard/profile");
  const [addLeadOpen, setAddLeadOpen] = useState(false);
  const [preselectedUniId, setPreselectedUniId] = useState<string | null>(null);

  const universities = partner.assignedUniversities ?? [];

  const openAddLead = (universityId: string | null) => {
    setPreselectedUniId(universityId);
    setAddLeadOpen(true);
  };

  return (
    <>
      <PartnerPage
        title="Dashboard"
        description="Your partner account and assigned universities."
        actions={
          <button type="button" onClick={() => openAddLead(null)} className={partnerPrimaryBtn}>
            <Plus className="h-4 w-4" /> Add a Lead
          </button>
        }
      >
        {/* Welcome */}
        <section className={`${partnerCard} overflow-hidden`}>
          <div className="relative overflow-hidden border-b border-slate-200">
            <BrandMotif className="-bottom-24 right-44 hidden h-72 sm:block" />
            <div className="relative flex flex-wrap items-center justify-between gap-5 p-5 sm:p-7">
              <div className="flex min-w-0 items-center gap-4">
                <PartnerAvatar
                  name={partner.fullName}
                  image={partner.profileImage}
                  className="h-14 w-14 text-xl sm:h-16 sm:w-16 sm:text-2xl"
                />
                <div className="min-w-0">
                  <h2 className="text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
                    Welcome, {partner.fullName}
                  </h2>
                  <p className="mt-1 text-sm leading-snug text-slate-600">
                    {partner.partnerType && `${partner.partnerType} · `}
                    <span className="whitespace-nowrap">Partner code {partner.partnerCode}</span>
                  </p>
                </div>
              </div>
              <Link href={profileHref} className={partnerSecondaryBtn}>
                Account Profile
              </Link>
            </div>
          </div>

          <dl className="grid gap-px bg-slate-200 sm:grid-cols-2 xl:grid-cols-4">
            <AccountStat
              label="Mobile Number"
              value={partner.phone}
              note={
                <span className="flex items-center gap-1 text-emerald-700">
                  <BadgeCheck className="h-3.5 w-3.5" /> Verified &amp; Unique
                </span>
              }
            />
            <AccountStat
              label="Email Status"
              value={partner.email}
              note={
                partner.emailVerified ? (
                  <span className="flex items-center gap-1 text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Email Verified
                  </span>
                ) : (
                  <span className="text-amber-800">Pending Verification</span>
                )
              }
            />
            <AccountStat
              label="Profile Status"
              value={partner.profileVerified ? "Verified Partner" : "Pending Verification"}
              note={
                <Link href={profileHref} className="text-red-700 underline-offset-2 hover:underline">
                  Manage Profile
                </Link>
              }
            />
            <AccountStat
              label="Working Model"
              value={partner.workingModel}
              note={[partner.city, partner.state].filter(Boolean).join(", ") || "India"}
            />
          </dl>
        </section>

        {(!partner.emailVerified || !partner.profileVerified) && (
          <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4">
            <div className="flex min-w-0 flex-1 basis-64 items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-700" />
              <div>
                <p className="text-sm font-semibold text-amber-900">
                  Complete your Account &amp; Profile Verification
                </p>
                <p className="mt-0.5 text-[13px] leading-snug text-amber-900">
                  Verify your email address and complete your partner profile to unlock full portal features.
                </p>
              </div>
            </div>
            <Link href={profileHref} className={partnerSecondaryBtn}>
              Verify Now
            </Link>
          </section>
        )}

        {/* Assigned universities */}
        <section className={partnerCard}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Assigned Universities ({universities.length})
              </h2>
              <p className="mt-0.5 text-[13px] leading-snug text-slate-500">
                Select any assigned university to register a student lead via its API.
              </p>
            </div>
            <Link
              href={leadsHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 underline-offset-2 hover:underline"
            >
              View Submitted Leads <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {universities.length > 0 ? (
            <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-6 xl:grid-cols-3">
              {universities.map((uni) => (
                <button
                  key={uni.id}
                  type="button"
                  onClick={() => openAddLead(uni.id)}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-slate-300 hover:shadow-[0_14px_28px_-16px_rgba(15,23,42,0.35)] focus-visible:!border-red-600 motion-safe:hover:-translate-y-0.5"
                >
                  <UniversityLogo name={uni.name} logoUrl={uni.logoUrl} />
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900">
                      {uni.name}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-slate-500">
                      {[uni.shortcode, uni.location].filter(Boolean).join(" · ") || "Click to add lead"}
                    </span>
                  </span>
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors group-hover:bg-red-50 group-hover:text-red-600">
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="px-6 py-12 text-center">
              <GraduationCap className="mx-auto h-8 w-8 text-slate-400" />
              <p className="mx-auto mt-3 max-w-sm text-sm text-slate-600">
                No universities assigned to your account yet. Contact your eCampus admin to assign universities.
              </p>
            </div>
          )}
        </section>
      </PartnerPage>

      <AddLeadModal
        open={addLeadOpen}
        onClose={() => setAddLeadOpen(false)}
        initialUniversityId={preselectedUniId}
        onLeadSubmitted={() => router.push(leadsHref)}
      />
    </>
  );
}
