export interface PartnerInvoice {
  id: string;
  number: string;
  date: string;
  description: string;
  /** Amount in rupees */
  amount: number;
  status: "Paid" | "Processing" | "Pending";
}

/** Static sample rows for the partner Invoices page, until the invoice backend is ready. */
export const partnerInvoices: PartnerInvoice[] = [
  { id: "6", number: "INV-SAMPLE-006", date: "2026-12-05", description: "November 2026 payout", amount: 18000, status: "Pending" },
  { id: "5", number: "INV-SAMPLE-005", date: "2026-11-05", description: "October 2026 payout", amount: 24000, status: "Processing" },
  { id: "4", number: "INV-SAMPLE-004", date: "2026-10-05", description: "September 2026 payout", amount: 15000, status: "Paid" },
  { id: "3", number: "INV-SAMPLE-003", date: "2026-09-05", description: "August 2026 payout", amount: 30000, status: "Paid" },
  { id: "2", number: "INV-SAMPLE-002", date: "2026-08-05", description: "July 2026 payout", amount: 12000, status: "Paid" },
  { id: "1", number: "INV-SAMPLE-001", date: "2026-07-05", description: "June 2026 payout", amount: 21000, status: "Paid" },
];
