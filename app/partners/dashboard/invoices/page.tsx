"use client";

import { useState } from "react";
import Link from "next/link";
import { ReceiptText } from "lucide-react";
import { usePartner } from "@/components/partners/partner-provider";
import { PartnerSelect, toOptions } from "@/components/partners/partner-select";
import { PartnerPage } from "@/components/partners/partner-shell";
import {
  PartnerBadge,
  partnerCard,
  partnerSecondaryBtn,
} from "@/components/partners/partner-ui";
import { partnerInvoices, type PartnerInvoice } from "@/data/partner-invoices";
import type { Partner } from "@/lib/partner-api";
import { usePartnerPath } from "@/lib/partner-routes";
import { cn } from "@/lib/utils";

const ALL_STATUSES = "All statuses";
const STATUS_OPTIONS = toOptions([ALL_STATUSES, "Paid", "Processing", "Pending"]);

const STATUS_TONES = {
  Paid: "success",
  Processing: "neutral",
  Pending: "warning",
} as const;

/* Same terms as the public partner page (app/partners/page.tsx) */
const PAYOUT_STEPS = [
  {
    title: "Admission confirmed",
    text: "The university confirms the admission of a student you referred.",
  },
  {
    title: "Monthly payout cycle",
    text: "Payouts for confirmed admissions are processed once every month.",
  },
  {
    title: "Paid to your bank",
    text: "The amount is sent directly to your registered bank account.",
  },
];

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

const sumAmounts = (invoices: PartnerInvoice[]) =>
  invoices.reduce((total, invoice) => total + invoice.amount, 0);

function InvoiceSummary({ invoices }: { invoices: PartnerInvoice[] }) {
  const paid = invoices.filter((invoice) => invoice.status === "Paid");
  const due = invoices.filter((invoice) => invoice.status !== "Paid");
  const totals = [
    { label: "Total invoiced", amount: sumAmounts(invoices), count: invoices.length },
    { label: "Paid", amount: sumAmounts(paid), count: paid.length },
    { label: "Awaiting payment", amount: sumAmounts(due), count: due.length },
  ];

  return (
    <dl className={cn(partnerCard, "grid gap-px overflow-hidden bg-slate-200 sm:grid-cols-3")}>
      {totals.map(({ label, amount, count }) => (
        <div key={label} className="bg-white px-5 py-4 sm:px-6">
          <dt className="text-[13px] text-slate-600">{label}</dt>
          <dd className="mt-1 text-xl font-bold tabular-nums text-slate-900">{rupees.format(amount)}</dd>
          <dd className="mt-0.5 text-xs text-slate-600">
            {count} {count === 1 ? "invoice" : "invoices"}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function InvoiceList({ invoices }: { invoices: PartnerInvoice[] }) {
  return (
    <>
      {/* Phones: one block per invoice */}
      <ul className="divide-y divide-slate-200 md:hidden">
        {invoices.map((invoice) => (
          <li key={invoice.id} className="space-y-2 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 text-sm font-semibold text-slate-900">{invoice.number}</div>
              <PartnerBadge tone={STATUS_TONES[invoice.status]}>{invoice.status}</PartnerBadge>
            </div>
            <div className="text-[13px] text-slate-700">{invoice.description}</div>
            <div className="flex items-end justify-between gap-3">
              <div className="text-base font-bold tabular-nums text-slate-900">
                {rupees.format(invoice.amount)}
              </div>
              <div className="text-xs text-slate-600">{formatDate(invoice.date)}</div>
            </div>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
            <tr className="[&>th]:whitespace-nowrap [&>th]:px-6 [&>th]:py-3 [&>th]:font-semibold">
              <th>Invoice</th>
              <th>Date</th>
              <th>Description</th>
              <th>Status</th>
              <th className="text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="hover:bg-slate-50 [&>td]:px-6 [&>td]:py-4">
                <td className="whitespace-nowrap font-semibold text-slate-900">{invoice.number}</td>
                <td className="whitespace-nowrap text-slate-600">{formatDate(invoice.date)}</td>
                <td className="text-slate-700">{invoice.description}</td>
                <td>
                  <PartnerBadge tone={STATUS_TONES[invoice.status]}>{invoice.status}</PartnerBadge>
                </td>
                <td className="whitespace-nowrap text-right font-semibold tabular-nums text-slate-900">
                  {rupees.format(invoice.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function BillingDetails({ partner }: { partner: Partner }) {
  const profileHref = usePartnerPath("/dashboard/profile");
  const rows = [
    { label: "Billed to", value: partner.organization || partner.fullName },
    { label: "Contact person", value: partner.fullName },
    { label: "Email", value: partner.email },
    { label: "Mobile", value: partner.phone },
    { label: "Location", value: [partner.city, partner.state].filter(Boolean).join(", ") },
    { label: "Working model", value: partner.workingModel },
  ];

  return (
    <section className={`${partnerCard} overflow-hidden`}>
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-base font-bold text-slate-900">Billing details</h2>
        <p className="mt-0.5 text-[13px] text-slate-600">Partner code {partner.partnerCode}</p>
      </div>
      <dl className="divide-y divide-slate-100 px-5 py-2">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex items-baseline justify-between gap-4 py-2.5 text-[13px]">
            <dt className="flex-shrink-0 text-slate-600">{label}</dt>
            <dd className="min-w-0 break-words text-right font-medium text-slate-900">
              {value || <span className="text-amber-800">Not added</span>}
            </dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-slate-200 p-5">
        <Link href={profileHref} className={`${partnerSecondaryBtn} w-full`}>
          Update details
        </Link>
      </div>
    </section>
  );
}

export default function PartnerInvoicesPage() {
  const partner = usePartner();
  const [status, setStatus] = useState(ALL_STATUSES);

  const visibleInvoices =
    status === ALL_STATUSES
      ? partnerInvoices
      : partnerInvoices.filter((invoice) => invoice.status === status);

  return (
    <PartnerPage
      title="Invoices"
      description="Your partner payouts and billing details."
      // Remove together with the sample rows in data/partner-invoices.ts
      actions={<PartnerBadge tone="neutral">Sample data</PartnerBadge>}
    >
      <InvoiceSummary invoices={partnerInvoices} />

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-5">
          <section className={partnerCard}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
              <h2 className="text-base font-bold text-slate-900">Payout invoices</h2>
              <PartnerSelect
                id="invoice-status"
                label="Invoice status"
                value={status}
                onChange={setStatus}
                options={STATUS_OPTIONS}
                className="w-full sm:w-44"
              />
            </div>
            {visibleInvoices.length > 0 ? (
              <InvoiceList invoices={visibleInvoices} />
            ) : (
              <div className="px-6 py-14 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                  <ReceiptText className="h-7 w-7" />
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  No invoices to show
                </h3>
                <p className="mx-auto mt-1.5 max-w-sm text-sm text-slate-600">
                  Invoices with this status will be listed here.
                </p>
              </div>
            )}
          </section>

          <section className={`${partnerCard} p-5 sm:p-6`}>
            <h2 className="text-base font-bold text-slate-900">How your payout works</h2>
            <ol className="mt-5 grid gap-5 sm:grid-cols-3">
              {PAYOUT_STEPS.map(({ title, text }, index) => (
                <li key={title} className="flex gap-3 sm:block">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-red-50 text-sm font-bold text-red-700">
                    {index + 1}
                  </span>
                  <div className="sm:mt-3">
                    <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <BillingDetails partner={partner} />
      </div>
    </PartnerPage>
  );
}
