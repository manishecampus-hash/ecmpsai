import type { Metadata } from "next";
import { AssessmentFlow } from "@/components/ai-job-assessment/assessment-flow";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Will AI Take My Job? Free AI Career Check | eCampus",
  description:
    "Answer a few quick questions about your work and get a free, personalised AI career report: your AI exposure score, skills to develop, future roles and a 90-day roadmap.",
  alternates: { canonical: "https://www.ecampusapp.com/will-ai-takes-my-jobs" },
};

export default function WillAiTakeMyJobPage() {
  return (
    <main className="bg-white">
      <AssessmentFlow />
      <Footer />
    </main>
  );
}
