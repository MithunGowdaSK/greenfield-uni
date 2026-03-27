import jsPDF from "jspdf";
import { syllabusData } from "@/data/syllabus-data";

const PRIMARY = [30, 58, 138] as const;   // navy blue
const ACCENT  = [14, 165, 233] as const;  // sky blue
const LIGHT   = [241, 245, 249] as const; // slate-100
const DARK    = [15, 23, 42] as const;    // slate-900
const GREY    = [100, 116, 139] as const; // slate-500

export function generateSyllabusPDF(departmentId: string): void {
  const data = syllabusData[departmentId];
  if (!data) return;

  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const W = 210;
  const MARGIN = 15;
  const CONTENT_W = W - MARGIN * 2;

  // ─── COVER PAGE ──────────────────────────────────────────────────────────────
  // Header band
  doc.setFillColor(...PRIMARY);
  doc.rect(0, 0, W, 60, "F");

  // College name
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("Greenfield Institute of Technology", W / 2, 22, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Greenfield Campus, Innovation Park, Techno City - 560001", W / 2, 30, { align: "center" });
  doc.text("admissions@git.edu.in  |  +91 80 1234 5678", W / 2, 36, { align: "center" });

  // Accent stripe
  doc.setFillColor(...ACCENT);
  doc.rect(0, 58, W, 4, "F");

  // Document title box
  doc.setFillColor(...LIGHT);
  doc.roundedRect(MARGIN, 75, CONTENT_W, 55, 3, 3, "F");

  doc.setTextColor(...PRIMARY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("COURSE SYLLABUS", W / 2, 90, { align: "center" });

  doc.setFontSize(13);
  doc.text(data.name, W / 2, 100, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...GREY);
  doc.text(data.degree, W / 2, 110, { align: "center" });
  doc.text(`Duration: ${data.duration}`, W / 2, 118, { align: "center" });
  doc.text(`Total Credits: ${data.totalCredits}`, W / 2, 126, { align: "center" });

  // Academic year
  doc.setFillColor(...PRIMARY);
  doc.roundedRect(MARGIN, 140, CONTENT_W, 12, 2, 2, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Academic Year 2025 – 2026", W / 2, 148, { align: "center" });

  // Info grid
  const infoY = 162;
  const infoItems = [
    ["Affiliated to", "Techno City University"],
    ["Approved by", "AICTE, New Delhi"],
    ["Accreditation", "NBA & NAAC A+"],
    ["Academic System", "Semester-based Credit System"],
  ];
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  infoItems.forEach(([label, value], i) => {
    const x = MARGIN + (i % 2) * (CONTENT_W / 2 + 5);
    const y = infoY + Math.floor(i / 2) * 10;
    doc.setTextColor(...GREY);
    doc.text(`${label}:`, x, y);
    doc.setTextColor(...DARK);
    doc.setFont("helvetica", "bold");
    doc.text(value, x + 30, y);
    doc.setFont("helvetica", "normal");
  });

  // Footer on cover
  doc.setFillColor(...PRIMARY);
  doc.rect(0, 282, W, 15, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.text(`Generated on ${new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}`, W / 2, 291, { align: "center" });

  // ─── SEMESTER PAGES ──────────────────────────────────────────────────────────
  data.semesters.forEach((sem) => {
    doc.addPage();

    // Page header
    doc.setFillColor(...PRIMARY);
    doc.rect(0, 0, W, 18, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Greenfield Institute of Technology", MARGIN, 8);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(data.name, MARGIN, 14);

    // Accent stripe
    doc.setFillColor(...ACCENT);
    doc.rect(0, 18, W, 2, "F");

    // Semester title
    const semLabel = `Semester ${sem.semester}`;
    doc.setFillColor(...LIGHT);
    doc.rect(MARGIN, 26, CONTENT_W, 10, "F");
    doc.setTextColor(...PRIMARY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(semLabel, MARGIN + 4, 33);

    const totalSemCredits = sem.subjects.reduce((s, sub) => s + sub.credits, 0);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...GREY);
    doc.text(`Total Credits: ${totalSemCredits}`, W - MARGIN - 2, 33, { align: "right" });

    // Table header
    const tableTop = 42;
    const cols = { code: MARGIN, name: MARGIN + 22, credits: W - MARGIN - 28, type: W - MARGIN - 8 };

    doc.setFillColor(...PRIMARY);
    doc.rect(MARGIN, tableTop, CONTENT_W, 7, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text("Code", cols.code + 1, tableTop + 5);
    doc.text("Subject Name", cols.name, tableTop + 5);
    doc.text("Credits", cols.credits, tableTop + 5, { align: "right" });
    doc.text("Type", cols.type, tableTop + 5, { align: "right" });

    // Table rows
    let rowY = tableTop + 7;
    sem.subjects.forEach((sub, idx) => {
      const bg = idx % 2 === 0 ? [255, 255, 255] : [248, 250, 252];
      doc.setFillColor(bg[0], bg[1], bg[2]);
      doc.rect(MARGIN, rowY, CONTENT_W, 7, "F");

      doc.setTextColor(...DARK);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.text(sub.code, cols.code + 1, rowY + 5);
      doc.text(sub.name, cols.name, rowY + 5);
      doc.text(String(sub.credits), cols.credits, rowY + 5, { align: "right" });

      // Type badge color
      const typeColor: Record<string, readonly [number, number, number]> = {
        Theory:  [30, 58, 138],
        Lab:     [5, 150, 105],
        Project: [217, 119, 6],
      };
      doc.setTextColor(...(typeColor[sub.type] ?? GREY));
      doc.setFont("helvetica", "bold");
      doc.text(sub.type, cols.type, rowY + 5, { align: "right" });

      rowY += 7;
    });

    // Bottom border on table
    doc.setDrawColor(...ACCENT);
    doc.setLineWidth(0.3);
    doc.line(MARGIN, rowY, MARGIN + CONTENT_W, rowY);

    // Credits summary box
    rowY += 6;
    doc.setFillColor(...LIGHT);
    doc.roundedRect(MARGIN, rowY, CONTENT_W, 10, 2, 2, "F");
    doc.setTextColor(...PRIMARY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(`Semester ${sem.semester} Total Credits: ${totalSemCredits}`, MARGIN + 4, rowY + 6.5);

    // Subject type legend
    rowY += 18;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    const legend = [
      { label: "Theory", color: [30, 58, 138] as const },
      { label: "Lab", color: [5, 150, 105] as const },
      { label: "Project", color: [217, 119, 6] as const },
    ];
    legend.forEach((l, i) => {
      doc.setFillColor(...l.color);
      doc.roundedRect(MARGIN + i * 28, rowY, 4, 4, 1, 1, "F");
      doc.setTextColor(...DARK);
      doc.text(l.label, MARGIN + i * 28 + 6, rowY + 3.5);
    });

    // Page footer
    doc.setFillColor(...PRIMARY);
    doc.rect(0, 282, W, 15, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text(data.name, MARGIN, 291);
    doc.text(`Page ${doc.getNumberOfPages()}`, W - MARGIN, 291, { align: "right" });
  });

  // Save
  const fileName = `${data.id.toUpperCase()}_Syllabus_GIT_2025-26.pdf`;
  doc.save(fileName);
}
