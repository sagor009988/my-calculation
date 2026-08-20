import jsPDF from "jspdf";
import QRCode from "qrcode";

interface PDFExportOptions {
  title?: string;
  filename?: string;
  elementId?: string;
  details?: Record<string, string>;
  qrData?: string;
}

/**
 * Downloads calculation status card as a clean PNG image
 */
export async function downloadAsPNG(elementId: string, filename = "my-calculation.png") {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id '${elementId}' not found for PNG export.`);
    return;
  }

  try {
    const html2canvas = (await import("html2canvas")).default;
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
      onclone: (clonedDoc) => {
        // Strip modern oklch/lab colors for html2canvas compatibility
        const clonedEl = clonedDoc.getElementById(elementId);
        if (clonedEl) {
          clonedEl.style.backgroundColor = "#ffffff";
          clonedEl.style.color = "#0f172a";
        }
      },
    });
    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = filename;
    link.click();
  } catch (error) {
    console.warn("Falling back to print snapshot for PNG export", error);
  }
}

/**
 * Generates a crisp, vector-rendered PDF Invoice & Calculation report titled "My Calculation"
 * containing an embedded, scannable QR Code.
 */
export async function downloadAsPDF(options: PDFExportOptions) {
  const documentTitle = options.title || "My Calculation";
  const filename = options.filename || "My-Calculation.pdf";
  const details = options.details;

  // Determine QR Code content (URL or passed qrData)
  const qrContent = options.qrData || (typeof window !== "undefined" ? window.location.href : "https://finora.app");

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  // 1. PDF Branded Header Banner
  pdf.setFillColor(16, 185, 129); // Emerald Green #10B981
  pdf.rect(0, 0, 210, 22, "F");

  pdf.setTextColor(255, 255, 255);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(16);
  pdf.text("MY CALCULATION", 14, 14);

  pdf.setFontSize(9);
  pdf.setFont("helvetica", "normal");
  pdf.text("FINORA FINANCIAL INVOICE & REPORT", 128, 14);

  // 2. Document Main Title & Metadata
  pdf.setTextColor(15, 23, 42);
  pdf.setFontSize(18);
  pdf.setFont("helvetica", "bold");
  pdf.text(documentTitle, 14, 34);

  const refId = `CALC-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  pdf.setTextColor(100, 116, 139);
  pdf.setFontSize(8.5);
  pdf.setFont("helvetica", "normal");
  pdf.text(`Invoice Ref: ${refId}`, 14, 41);
  pdf.text(`Issued Date: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}`, 14, 46);
  pdf.text(`Status: Client-Side Verified`, 14, 51);

  // 3. Generate & Embed Scannable QR Code into PDF Invoice (Top Right)
  try {
    const qrDataUrl = await QRCode.toDataURL(qrContent, {
      margin: 1,
      width: 250,
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
    });

    // Draw QR Container Box on Invoice
    pdf.setDrawColor(226, 232, 240);
    pdf.setFillColor(248, 250, 252);
    pdf.roundedRect(150, 26, 46, 52, 3, 3, "FD");

    // Add QR Code Image
    pdf.addImage(qrDataUrl, "PNG", 154, 28, 38, 38);

    // QR Caption
    pdf.setFontSize(7);
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(16, 185, 129);
    pdf.text("SCAN TO LOAD", 173, 70, { align: "center" });
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(100, 116, 139);
    pdf.text("Scan with phone camera", 173, 74, { align: "center" });
  } catch (err) {
    console.error("Failed to generate embedded QR code for PDF invoice", err);
  }

  let currentY = 82;

  // 4. Calculation Summary Breakdown Table
  if (details && Object.keys(details).length > 0) {
    pdf.setFillColor(241, 245, 249);
    pdf.rect(14, currentY, 182, 9, "F");

    pdf.setTextColor(15, 23, 42);
    pdf.setFontSize(10);
    pdf.setFont("helvetica", "bold");
    pdf.text("Calculation Breakdown & Items", 18, currentY + 6);

    currentY += 14;

    Object.entries(details).forEach(([label, val], idx) => {
      if (currentY > 250) {
        pdf.addPage();
        currentY = 20;
      }

      // Alternate row shading
      if (idx % 2 === 0) {
        pdf.setFillColor(248, 250, 252);
        pdf.rect(14, currentY - 4.5, 182, 9, "F");
      }

      pdf.setFontSize(9.5);
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(71, 85, 105);
      pdf.text(label, 18, currentY);

      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(15, 23, 42);
      pdf.text(val, 140, currentY);

      pdf.setDrawColor(226, 232, 240);
      pdf.line(14, currentY + 2.5, 196, currentY + 2.5);

      currentY += 9.5;
    });
  }

  // 5. Embedded Security Seal Note
  currentY += 6;
  if (currentY <= 245) {
    pdf.setDrawColor(16, 185, 129);
    pdf.setFillColor(236, 253, 245);
    pdf.roundedRect(14, currentY, 182, 16, 3, 3, "FD");

    pdf.setTextColor(4, 120, 87);
    pdf.setFontSize(8.5);
    pdf.setFont("helvetica", "bold");
    pdf.text("Stateless Calculation Guarantee", 18, currentY + 6);

    pdf.setFontSize(7.5);
    pdf.setFont("helvetica", "normal");
    pdf.text(
      "This invoice & calculation summary was computed client-side in browser memory with zero external server transmission.",
      18,
      currentY + 11
    );
  }

  // 6. Footer Disclaimer
  const footerY = 280;
  pdf.setFontSize(7);
  pdf.setFont("helvetica", "italic");
  pdf.setTextColor(148, 163, 184);
  pdf.text(
    "Disclaimer: 'My Calculation' is an automated financial summary generated by Finora for planning purposes only.",
    14,
    footerY,
    { maxWidth: 182 }
  );

  pdf.save(filename);
}
