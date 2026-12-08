import type { Metadata } from "next";
import { PartnerHero } from "@/components/partners/partner-hero";
import { PartnerSections } from "@/components/partners/partner-sections";
import FAQ from "@/components/home/faq";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "eCampus Partner Program | Start Your EdTech Business With Zero Investment",
  description:
    "Join the eCampus Partner Program with zero investment. Guide students to 100+ UGC-approved online universities, track applications in real time, and earn monthly payouts.",
  alternates: { canonical: "https://www.ecampusapp.com/partners" },
};

const PARTNER_FAQS = [
  {
    question: "For which eCampus courses will I receive partner income?",
    answer:
      "You earn partner payouts across all eligible online UG, PG, Diploma, Doctorate (DBA), and Certification programs offered by our 100+ partner universities on eCampus.",
  },
  {
    question: "Is there any fee or investment required to join the Partner Program?",
    answer:
      "No. Joining the eCampus Partner Program is 100% free with zero registration, setup, or franchise fees.",
  },
  {
    question: "When and how will I receive my partner payouts?",
    answer:
      "Once a referred student's admission is confirmed by the university, payouts are processed systematically on a monthly cycle directly to your registered bank account.",
  },
  {
    question: "What is the difference between Lead Only and Lead + Admission models?",
    answer:
      "In the Lead Only model, you share student leads and our counseling team handles calling and admission formalities. In the Lead + Admission model, you counsel the student end-to-end and earn a higher payout.",
  },
  {
    question: "Who can become an eCampus Partner?",
    answer:
      "Educators, coaching institute owners, career counselors, content creators, HR professionals, freelancers, and homemakers can all join — no prior direct sales experience is required.",
  },
  {
    question: "Do I get dedicated support and training after onboarding?",
    answer:
      "Yes. Every partner is assigned a Relationship Manager along with access to our AI Course Finder, comparison tools, and marketing creatives.",
  },
];

export default function PartnersPage() {
  return (
    <main className="bg-white">
      <PartnerHero />
      <PartnerSections />
      <div className="border-t border-slate-100 pt-8 sm:pt-12">
        <FAQ
          items={PARTNER_FAQS}
          headingClassName="whitespace-nowrap text-[clamp(12px,4.2vw,24px)] font-extrabold leading-tight tracking-tight text-slate-900 sm:whitespace-normal sm:text-3xl md:text-4xl"
        />
      </div>
      <Footer />
    </main>
  );
}
