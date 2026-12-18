import type { CareerReport } from "@/lib/ai-job-assessment";
import { REPORT_DISCLAIMER } from "@/data/ai-job-assessment";

type RGB = [number, number, number];

const RED: RGB = [220, 38, 38];
const DARK: RGB = [15, 23, 42];
const BODY: RGB = [51, 65, 85];
const MUTED: RGB = [100, 116, 139];
const FAINT: RGB = [148, 163, 184];
const RULE: RGB = [226, 232, 240];
const PANEL: RGB = [248, 250, 252];
const GREEN: RGB = [22, 163, 74];
const AMBER: RGB = [217, 119, 6];

const LOGO_SRC = "/image/logo.png";
const LOGO_RATIO = 1020 / 257;
const SITE = "www.ecampusapp.com";

const PRIORITY_LABEL = { high: "High", medium: "Medium", future: "Future advantage" } as const;
const PRIORITY_COLOR: Record<keyof typeof PRIORITY_LABEL, RGB> = { high: RED, medium: AMBER, future: GREEN };

const BAND_COLOR: Record<CareerReport["exposure"]["band"], RGB> = { low: GREEN, moderate: AMBER, high: RED };
const readinessColor = (score: number): RGB => (score >= 70 ? GREEN : score >= 40 ? AMBER : RED);

/* Fetches the logo as a data URL so jsPDF can embed it; null if it can't be loaded */
async function loadLogo(): Promise<string | null> {
  try {
    const res = await fetch(LOGO_SRC);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

/* Stable reference number derived from the report's timestamp, e.g. EC-AIR-20261218-4F2A */
function reportNumber(report: CareerReport) {
  const d = new Date(report.generatedAt);
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  let hash = 0;
  for (const ch of report.generatedAt + report.profile.role) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return `EC-AIR-${ymd}-${hash.toString(16).toUpperCase().slice(-4).padStart(4, "0")}`;
}

/* Builds an official, branded A4 PDF of the career report and downloads it */
export async function downloadCareerReport(report: CareerReport) {
  const [{ default: jsPDF }, logo] = await Promise.all([import("jspdf"), loadLogo()]);
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 48;
  const width = pageW - margin * 2;
  const contentTop = 100;
  const contentBottom = pageH - 64;
  let y = contentTop;
  let sectionNo = 0;

  const issued = new Date(report.generatedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const refNo = reportNumber(report);

  /* ---------- primitives ---------- */

  const font = (size: number, bold = false, color: RGB = BODY) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
  };

  const ensure = (space: number) => {
    if (y + space > contentBottom) {
      doc.addPage();
      y = contentTop;
    }
  };

  const text = (value: string, opts: { size?: number; bold?: boolean; color?: RGB; indent?: number; gap?: number } = {}) => {
    const { size = 10, bold = false, color = BODY, indent = 0, gap = 4 } = opts;
    font(size, bold, color);
    const lines: string[] = doc.splitTextToSize(value, width - indent);
    const lineH = size * 1.45;
    lines.forEach((line) => {
      ensure(lineH);
      doc.text(line, margin + indent, y);
      y += lineH;
    });
    y += gap;
  };

  /* Bullet with a hanging indent so wrapped lines align with the text, not the dot */
  const bullet = (value: string, opts: { lead?: string; indent?: number } = {}) => {
    const indent = opts.indent ?? 4;
    const textX = margin + indent + 12;
    const avail = width - indent - 12;
    const lineH = 10 * 1.45;
    font(10);
    const lines: string[] = doc.splitTextToSize(opts.lead ? `${opts.lead} ${value}` : value, avail);
    ensure(lineH);
    doc.setFillColor(...RED);
    doc.circle(margin + indent + 3, y - 3.3, 1.8, "F");
    lines.forEach((line, i) => {
      ensure(lineH);
      if (i === 0 && opts.lead && line.startsWith(opts.lead)) {
        font(10, true, DARK);
        doc.text(opts.lead, textX, y);
        const leadW = doc.getTextWidth(`${opts.lead} `);
        font(10);
        doc.text(line.slice(opts.lead.length + 1), textX + leadW, y);
      } else {
        font(10);
        doc.text(line, textX, y);
      }
      y += lineH;
    });
    y += 3;
  };

  const section = (title: string) => {
    sectionNo += 1;
    ensure(64);
    y += 14;
    font(11, true, RED);
    const num = String(sectionNo).padStart(2, "0");
    doc.text(num, margin, y);
    font(11, true, DARK);
    doc.text(title.toUpperCase(), margin + 24, y);
    y += 8;
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.75);
    doc.line(margin, y, margin + width, y);
    doc.setDrawColor(...RED);
    doc.setLineWidth(1.5);
    doc.line(margin, y, margin + 40, y);
    y += 16;
  };

  const subheading = (value: string) => {
    ensure(50); // keep the heading with at least its first line
    text(value, { size: 10, bold: true, color: DARK, gap: 3 });
  };

  /* Simple bordered table that repeats its header row after a page break */
  const table = (cols: { label: string; width: number }[], rows: { cells: string[]; colors?: (RGB | undefined)[] }[]) => {
    const pad = 7;
    const size = 9.5;
    const lineH = size * 1.4;
    const headH = 22;

    const drawHeader = () => {
      doc.setFillColor(...DARK);
      doc.rect(margin, y, width, headH, "F");
      font(8.5, true, [255, 255, 255]);
      let x = margin;
      cols.forEach((c) => {
        doc.text(c.label.toUpperCase(), x + pad, y + 14.5);
        x += c.width;
      });
      y += headH;
    };

    ensure(headH + 30);
    drawHeader();
    rows.forEach((row, r) => {
      font(size);
      const wrapped = row.cells.map((cell, i) => doc.splitTextToSize(cell, cols[i].width - pad * 2) as string[]);
      const rowH = Math.max(...wrapped.map((l) => l.length)) * lineH + pad * 2 - 3;
      if (y + rowH > contentBottom) {
        doc.addPage();
        y = contentTop;
        drawHeader();
      }
      if (r % 2 === 1) {
        doc.setFillColor(...PANEL);
        doc.rect(margin, y, width, rowH, "F");
      }
      let x = margin;
      wrapped.forEach((lines, i) => {
        font(size, i === 0, row.colors?.[i] ?? (i === 0 ? DARK : BODY));
        lines.forEach((line, li) => doc.text(line, x + pad, y + pad + size - 1 + li * lineH));
        x += cols[i].width;
      });
      y += rowH;
      doc.setDrawColor(...RULE);
      doc.setLineWidth(0.5);
      doc.line(margin, y, margin + width, y);
    });
    y += 10;
  };

  /* ---------- title block (page 1) ---------- */

  font(8, true, RED);
  doc.text("PERSONAL CAREER ASSESSMENT", margin, y);
  y += 22;
  font(22, true, DARK);
  doc.text("AI Career Readiness Report", margin, y);
  y += 18;
  font(10.5, false, MUTED);
  doc.text("Will AI take my job? An assessment of how AI may affect your role, and how to prepare.", margin, y);
  y += 20;

  // Profile details panel
  const details: [string, string][] = [
    ["Current role", report.profile.role],
    ["Field", report.profile.field],
    ["Experience", report.profile.experience || "Not specified"],
    ["Date of issue", issued],
    ["Career goals", report.profile.goals.join(", ")],
    ["Reference no.", refNo],
  ];
  const colW = width / 2;
  const panelPad = 14;
  const rowGap = 30;
  const panelH = panelPad * 2 + Math.ceil(details.length / 2) * rowGap - 6;
  doc.setFillColor(...PANEL);
  doc.setDrawColor(...RULE);
  doc.setLineWidth(0.75);
  doc.roundedRect(margin, y, width, panelH, 4, 4, "FD");
  details.forEach(([label, value], i) => {
    const cx = margin + panelPad + (i % 2) * colW;
    const cy = y + panelPad + 8 + Math.floor(i / 2) * rowGap;
    font(7.5, true, FAINT);
    doc.text(label.toUpperCase(), cx, cy);
    font(10, true, DARK);
    const val = (doc.splitTextToSize(value, colW - panelPad * 2) as string[])[0];
    doc.text(val, cx, cy + 13);
  });
  y += panelH + 18;

  // Score cards
  const gap = 12;
  const cardW = (width - gap * 2) / 3;
  const cardH = 82;
  const cards: { label: string; value: string; suffix?: string; note: string; color: RGB }[] = [
    { label: "AI exposure score", value: String(report.exposure.score), suffix: "/100", note: report.exposure.category, color: BAND_COLOR[report.exposure.band] },
    { label: "Career outlook", value: report.exposure.outlook, note: "Expected change to your role", color: BAND_COLOR[report.exposure.band] },
    { label: "Future readiness", value: String(report.readiness.score), suffix: "/100", note: report.readiness.label, color: readinessColor(report.readiness.score) },
  ];
  cards.forEach((c, i) => {
    const x = margin + i * (cardW + gap);
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.75);
    doc.rect(x, y, cardW, cardH, "FD");
    doc.setFillColor(...c.color);
    doc.rect(x, y, cardW, 3, "F");
    font(7.5, true, MUTED);
    doc.text(c.label.toUpperCase(), x + 12, y + 20);
    font(c.suffix ? 24 : 17, true, c.color);
    doc.text(c.value, x + 12, y + 50);
    if (c.suffix) {
      const vw = doc.getTextWidth(c.value);
      font(10, true, FAINT);
      doc.text(c.suffix, x + 14 + vw, y + 50);
    }
    font(8.5, false, BODY);
    doc.text((doc.splitTextToSize(c.note, cardW - 24) as string[])[0], x + 12, y + 68);
  });
  y += cardH + 6;

  /* ---------- report body ---------- */

  section("Career exposure summary");
  text(report.exposure.summary);
  text(
    `Your AI exposure score of ${report.exposure.score}/100 places your role in the "${report.exposure.category}" band, with a career outlook of "${report.exposure.outlook}". ` +
      `Your future readiness is rated ${report.readiness.label.toLowerCase()} (${report.readiness.score}/100).`,
  );

  section("AI automation breakdown");
  const automationRows = [
    ...report.automation.automatable.map((t) => ({
      cells: [t.task, "Likely AI-assisted", `About ${t.automation}% of this work can be automated`],
      colors: [undefined, RED] as (RGB | undefined)[],
    })),
    ...report.automation.human.map((t) => ({
      cells: [t.task, "Human-led", t.humanTrait ?? "Needs your judgment"],
      colors: [undefined, GREEN] as (RGB | undefined)[],
    })),
  ];
  if (automationRows.length) {
    table(
      [
        { label: "Task", width: width * 0.42 },
        { label: "AI impact", width: width * 0.2 },
        { label: "Assessment", width: width * 0.38 },
      ],
      automationRows,
    );
  } else {
    text("No tasks were selected for this assessment.");
  }

  section("Your current strengths");
  report.strengths.forEach((s) => bullet(s.note, { lead: `${s.label}:` }));

  section("Skills to develop");
  table(
    [
      { label: "Skill", width: width * 0.3 },
      { label: "Priority", width: width * 0.18 },
      { label: "Why it matters", width: width * 0.52 },
    ],
    report.skillsToDevelop.map((s) => ({
      cells: [s.name, PRIORITY_LABEL[s.priority], s.why.charAt(0).toUpperCase() + s.why.slice(1)],
      colors: [undefined, PRIORITY_COLOR[s.priority]],
    })),
  );

  section("Future career opportunities");
  report.careerPaths.forEach((p) => {
    ensure(40);
    text(p.title, { size: 10.5, bold: true, color: DARK, gap: 1 });
    text(`${p.why.charAt(0).toUpperCase() + p.why.slice(1)}.`, { gap: 1 });
    text(`Key skills: ${p.skills.join(", ")}`, { size: 9, color: MUTED, gap: 8 });
  });

  section("Your 90-day roadmap");
  report.roadmap.forEach((m) => {
    ensure(44);
    font(8, true, RED);
    doc.text(m.month.toUpperCase(), margin, y);
    y += 13;
    text(m.theme, { size: 10.5, bold: true, color: DARK, gap: 3 });
    m.tasks.forEach((t) => bullet(t));
    y += 6;
  });

  section("Final recommendation");
  text(report.summary, { gap: 8 });
  if (report.courses.length) {
    subheading("Recommended eCampus programs");
    report.courses.forEach((c) => {
      const top = y - 10;
      bullet(`${SITE}${c.href}`, { lead: `${c.label}:` });
      doc.link(margin, top, width, y - top - 3, { url: `https://${SITE}${c.href}` });
    });
  }

  // Disclaimer box
  font(8.5);
  const discLines: string[] = doc.splitTextToSize(report.disclaimer ?? REPORT_DISCLAIMER, width - 28);
  const discH = 30 + discLines.length * 12;
  ensure(discH + 20);
  y += 14;
  doc.setFillColor(...PANEL);
  doc.setDrawColor(...RULE);
  doc.setLineWidth(0.75);
  doc.rect(margin, y, width, discH, "FD");
  font(7.5, true, MUTED);
  doc.text("DISCLAIMER", margin + 14, y + 17);
  font(8.5, false, MUTED);
  discLines.forEach((line, i) => doc.text(line, margin + 14, y + 31 + i * 12));
  y += discH + 12;
  font(8, false, FAINT);
  doc.text("This is a system-generated report and does not require a signature.", margin, y);

  /* ---------- letterhead and footer on every page ---------- */

  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);

    // Header: logo left, report details right, red rule below
    const logoH = 30;
    if (logo) {
      doc.addImage(logo, "PNG", margin, 26, logoH * LOGO_RATIO, logoH);
    } else {
      font(20, true, DARK);
      doc.text("eCampus", margin, 48);
    }
    const right = pageW - margin;
    font(9, true, DARK);
    doc.text("AI CAREER READINESS REPORT", right, 34, { align: "right" });
    font(8, false, MUTED);
    doc.text(`Ref: ${refNo}`, right, 47, { align: "right" });
    doc.text(`Issued: ${issued}`, right, 59, { align: "right" });
    doc.setDrawColor(...RED);
    doc.setLineWidth(2);
    doc.line(margin, 72, right, 72);
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.5);
    doc.line(margin, 75, right, 75);

    // Footer
    const fy = pageH - 40;
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.5);
    doc.line(margin, fy, right, fy);
    font(8, true, DARK);
    doc.text("eCampus", margin, fy + 15);
    const brandW = doc.getTextWidth("eCampus  ");
    font(8, false, MUTED);
    doc.text(`|  ${SITE}`, margin + brandW, fy + 15);
    doc.link(margin + brandW, fy + 6, doc.getTextWidth(`|  ${SITE}`), 12, { url: `https://${SITE}` });
    doc.text("Confidential: prepared for personal career guidance", pageW / 2, fy + 15, { align: "center" });
    doc.text(`Page ${p} of ${pages}`, right, fy + 15, { align: "right" });
  }

  doc.setProperties({
    title: `AI Career Readiness Report - ${report.profile.role}`,
    subject: "AI career assessment",
    author: "eCampus",
    creator: "eCampus",
  });

  doc.save(`ecampus-ai-career-report-${report.profile.role.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.pdf`);
}
