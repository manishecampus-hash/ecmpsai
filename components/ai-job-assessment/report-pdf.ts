import type { CareerReport } from "@/lib/ai-job-assessment";
import { REPORT_DISCLAIMER } from "@/data/ai-job-assessment";

const RED: [number, number, number] = [220, 38, 38];
const DARK: [number, number, number] = [15, 23, 42];
const BODY: [number, number, number] = [71, 85, 105];

const PRIORITY_LABEL = { high: "High priority", medium: "Medium priority", future: "Future advantage" } as const;

/* Builds a simple branded PDF of the career report and downloads it */
export async function downloadCareerReport(report: CareerReport) {
  const { default: jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 48;
  const width = pageW - margin * 2;
  let y = 0;

  const ensure = (space: number) => {
    if (y + space > pageH - 56) {
      doc.addPage();
      y = 56;
    }
  };

  const text = (value: string, opts: { size?: number; bold?: boolean; color?: [number, number, number]; indent?: number; gap?: number } = {}) => {
    const { size = 10.5, bold = false, color = BODY, indent = 0, gap = 4 } = opts;
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines: string[] = doc.splitTextToSize(value, width - indent);
    const lineH = size * 1.4;
    ensure(lines.length * lineH);
    lines.forEach((line) => {
      doc.text(line, margin + indent, y);
      y += lineH;
    });
    y += gap;
  };

  const heading = (value: string) => {
    ensure(40);
    y += 10;
    doc.setFillColor(...RED);
    doc.rect(margin, y - 11, 3, 15, "F");
    text(value, { size: 13, bold: true, color: DARK, indent: 10, gap: 6 });
  };

  const bullet = (value: string) => text(`•  ${value}`, { indent: 6, gap: 2 });

  // Header band
  doc.setFillColor(...RED);
  doc.rect(0, 0, pageW, 92, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text("eCampus · AI Career Report", margin, 46);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.text(
    `${report.profile.role} · ${report.profile.field} · ${new Date(report.generatedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}`,
    margin,
    68,
  );
  y = 124;

  heading("Career Exposure Score");
  text(`AI Exposure Score: ${report.exposure.score}/100 (${report.exposure.category})`, { bold: true, color: DARK });
  text(`Career outlook: ${report.exposure.outlook}. ${report.exposure.summary}`);
  text(`Future readiness: ${report.readiness.label} (${report.readiness.score}/100)`);

  heading("AI Automation Breakdown");
  text("More likely to be automated or AI-assisted", { bold: true, color: DARK, gap: 2 });
  (report.automation.automatable.length ? report.automation.automatable : [{ task: "No highly automatable tasks selected", automation: 0 }]).forEach((t) =>
    bullet(t.automation ? `${t.task} (about ${t.automation}% automatable)` : t.task),
  );
  y += 4;
  text("Needs your human judgment", { bold: true, color: DARK, gap: 2 });
  (report.automation.human.length ? report.automation.human : [{ task: "Review the tasks above with a human eye", automation: 0 }]).forEach((t) =>
    bullet(t.humanTrait ? `${t.task} — ${t.humanTrait}` : t.task),
  );

  heading("Your Current Strengths");
  report.strengths.forEach((s) => bullet(`${s.label} (${s.note})`));

  heading("Skills to Develop");
  report.skillsToDevelop.forEach((s) => bullet(`${s.name} — ${PRIORITY_LABEL[s.priority]}. ${s.why}.`));

  heading("Future Career Opportunities");
  report.careerPaths.forEach((p) => bullet(`${p.title}: ${p.why}. Key skills: ${p.skills.join(", ")}.`));

  heading("Your 90-Day Roadmap");
  report.roadmap.forEach((m) => {
    text(`${m.month}: ${m.theme}`, { bold: true, color: DARK, gap: 2 });
    m.tasks.forEach(bullet);
    y += 4;
  });

  heading("Final Recommendation");
  text(report.summary);
  if (report.courses.length) {
    text("Recommended eCampus programs:", { bold: true, color: DARK, gap: 2 });
    report.courses.forEach((c) => bullet(`${c.label} — www.ecampusapp.com${c.href}`));
  }

  y += 8;
  text(REPORT_DISCLAIMER, { size: 8.5, color: [148, 163, 184] });

  doc.save(`ecampus-ai-career-report-${report.profile.role.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.pdf`);
}
