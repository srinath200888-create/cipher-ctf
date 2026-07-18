import { NextRequest } from "next/server";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { EVENT_CONFIG } from "@/lib/event-config";

export async function GET(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id") || "CTF2026-00001";

    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);

    let page = doc.addPage([595.28, 841.89]);
    const { width, height } = page.getSize();

    const drawText = (text: string, x: number, y: number, opts: { size?: number; bold?: boolean; color?: number[] } = {}) => {
      page.drawText(text, {
        x,
        y,
        size: opts.size || 11,
        font: opts.bold ? bold : font,
        color: rgb(opts.color?.[0] || 0, opts.color?.[1] || 0, opts.color?.[2] || 0),
      });
    };

    const gray = [0.4, 0.4, 0.4];
    const dark = [0.1, 0.1, 0.1];
    const blue = [0.23, 0.51, 0.96];

    page.drawRectangle({
      x: 0,
      y: height - 120,
      width,
      height: 120,
      color: rgb(0.05, 0.07, 0.12),
    });

    drawText(EVENT_CONFIG.name, 50, height - 70, { size: 24, bold: true, color: blue });
    drawText(EVENT_CONFIG.subTagline, 50, height - 95, { size: 11, color: gray });

    drawText("OD CONSENT FORM", 50, height - 140, { size: 16, bold: true, color: dark });

    const lineY = height - 160;
    page.drawLine({
      start: { x: 50, y: lineY },
      end: { x: width - 50, y: lineY },
      thickness: 1,
      color: rgb(0.85, 0.85, 0.85),
    });

    const fields = [
      { label: "Registration ID", value: id },
      { label: "Event", value: EVENT_CONFIG.name },
      { label: "Date", value: EVENT_CONFIG.date },
      { label: "Time", value: `${EVENT_CONFIG.startTime} – ${EVENT_CONFIG.endTime}` },
      { label: "Venue", value: EVENT_CONFIG.venue },
      { label: "Organizer", value: EVENT_CONFIG.organizer },
    ];

    let y = height - 190;
    for (const field of fields) {
      drawText(field.label, 50, y, { size: 9, color: gray });
      drawText(field.value, 50, y - 16, { size: 11, bold: true, color: dark });
      y -= 45;
    }

    y -= 20;

    drawText("Student Details", 50, y, { size: 13, bold: true, color: dark });
    y -= 30;

    const studentFields = [
      { label: "Student Name", value: "_________________________" },
      { label: "Register Number", value: "_________________________" },
      { label: "Department", value: "_________________________" },
      { label: "Year / Semester", value: "_________________________" },
    ];

    for (const field of studentFields) {
      drawText(field.label, 50, y, { size: 9, color: gray });
      drawText(field.value, 160, y, { size: 10, color: dark });
      y -= 28;
    }

    y -= 30;

    const declaration =
      "I hereby give my consent for the above-mentioned student to participate in the " +
      "Cipher CTF '26 cybersecurity competition organized by the School of Computing, " +
      "Sathyabama Institute of Science and Technology on 23 July 2026.";

    drawText("Declaration", 50, y, { size: 13, bold: true, color: dark });
    y -= 25;
    drawText(declaration, 50, y, { size: 10, color: dark });

    y -= 60;

    drawText("Signatures", 50, y, { size: 13, bold: true, color: dark });
    y -= 35;

    const signatureFields = [
      { label: "Student", x: 50 },
      { label: "Faculty Coordinator", x: 250 },
      { label: "HOD / Principal", x: 430 },
    ];

    for (const sig of signatureFields) {
      drawText(sig.label, sig.x, y, { size: 9, color: gray });
      page.drawLine({
        start: { x: sig.x, y: y - 25 },
        end: { x: sig.x + 120, y: y - 25 },
        thickness: 1,
        color: rgb(0.7, 0.7, 0.7),
      });
      drawText("(Signature)", sig.x, y - 40, { size: 8, color: gray });
    }

    y -= 100;
    drawText(`${EVENT_CONFIG.institute}`, 50, y, { size: 9, color: gray });
    drawText(`${EVENT_CONFIG.instituteAddress}`, 50, y - 15, { size: 8, color: gray });

    const pdfBytes = await doc.save();
    const buffer = Buffer.from(pdfBytes);

    return new Response(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="od-consent-${id}.pdf"`,
      },
    });
  } catch (error) {
    return Response.json(
      { success: false, message: "Failed to generate PDF" },
      { status: 500 }
    );
  }
}
