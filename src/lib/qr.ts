import QRCode from "qrcode";

export async function generateQrDataUrl(text: string): Promise<string> {
  try {
    return await QRCode.toDataURL(text, {
      width: 400,
      margin: 2,
      color: {
        dark: "#1c2b22", // deep emerald charcoal
        light: "#fffef9", // warm ivory silk
      },
      errorCorrectionLevel: "H",
    });
  } catch (err) {
    console.error("Failed to generate QR code", err);
    return "";
  }
}

/**
 * Creates an ornate, printable/sharable digital wedding pass image
 * with gold border, couple names, venue details, and the QR code,
 * then triggers immediate browser download.
 */
export async function downloadBrandedQrCard(options: {
  venueTitle: string;
  venueName: string;
  addressLines: string[];
  googleMapsUrl: string;
  filename: string;
}) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const width = 800;
  const height = 1000;
  canvas.width = width;
  canvas.height = height;

  // Background - Royal Ivory Silk with antique gradient
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, "#fffef9");
  bgGrad.addColorStop(0.5, "#faf4e8");
  bgGrad.addColorStop(1, "#f3e8d2");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Outer Gold Border
  ctx.strokeStyle = "#c59b48";
  ctx.lineWidth = 14;
  ctx.strokeRect(20, 20, width - 40, height - 40);

  // Inner Thin Gold Filigree Border
  ctx.strokeStyle = "#8f6723";
  ctx.lineWidth = 2;
  ctx.strokeRect(34, 34, width - 68, height - 68);

  // Corner decorative marks
  const drawCorner = (x: number, y: number, rX: number, rY: number) => {
    ctx.strokeStyle = "#c59b48";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + rX * 25, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + rY * 25);
    ctx.stroke();
  };
  drawCorner(42, 42, 1, 1);
  drawCorner(width - 42, 42, -1, 1);
  drawCorner(42, height - 42, 1, -1);
  drawCorner(width - 42, height - 42, -1, -1);

  // Header - Mangal Symbol
  ctx.textAlign = "center";
  ctx.fillStyle = "#8f6723";
  ctx.font = "bold 22px 'Cormorant Garamond', serif";
  ctx.fillText("॥ શ્રી ગણેશાય નમઃ ॥", width / 2, 85);

  // Couple Heading
  ctx.fillStyle = "#1e382b";
  ctx.font = "italic bold 38px 'Cormorant Garamond', serif";
  ctx.fillText("Kishan & Nidhi (Shona)", width / 2, 135);

  ctx.fillStyle = "#8f6723";
  ctx.font = "14px 'Marcellus', serif";
  ctx.letterSpacing = "4px";
  ctx.fillText("WEDDING LOCATION PASS · AHMEDABAD", width / 2, 170);

  // Gold separator
  ctx.beginPath();
  ctx.moveTo(width / 2 - 120, 195);
  ctx.lineTo(width / 2 + 120, 195);
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Venue Section
  ctx.fillStyle = "#1a3325";
  ctx.font = "bold 26px 'Cormorant Garamond', serif";
  ctx.fillText(options.venueTitle, width / 2, 240);

  ctx.fillStyle = "#333333";
  ctx.font = "16px 'Marcellus', sans-serif";
  let yPos = 275;
  for (const line of options.addressLines) {
    ctx.fillText(line, width / 2, yPos);
    yPos += 24;
  }

  // Generate QR image
  const qrDataUrl = await QRCode.toDataURL(options.googleMapsUrl, {
    width: 380,
    margin: 2,
    color: {
      dark: "#14291e",
      light: "#ffffff",
    },
    errorCorrectionLevel: "H",
  });

  const qrImg = new Image();
  qrImg.src = qrDataUrl;
  await new Promise((resolve) => {
    qrImg.onload = resolve;
  });

  // QR Container shadow & border
  const qrX = width / 2 - 170;
  const qrY = 380;
  ctx.fillStyle = "#ffffff";
  ctx.shadowColor = "rgba(0,0,0,0.12)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;
  ctx.fillRect(qrX - 10, qrY - 10, 360, 360);
  ctx.shadowColor = "transparent";

  // Gold frame around QR
  ctx.strokeStyle = "#c59b48";
  ctx.lineWidth = 3;
  ctx.strokeRect(qrX - 10, qrY - 10, 360, 360);

  ctx.drawImage(qrImg, qrX, qrY, 340, 340);

  // Instruction under QR
  ctx.fillStyle = "#14291e";
  ctx.font = "bold 18px 'Marcellus', serif";
  ctx.fillText("SCAN WITH MOBILE CAMERA FOR LIVE MAP NAVIGATION", width / 2, 790);

  ctx.fillStyle = "#705322";
  ctx.font = "italic 16px 'Cormorant Garamond', serif";
  ctx.fillText("Redirects instantly to Google Maps Directions", width / 2, 820);

  // Wedding Date footer
  ctx.fillStyle = "#1e382b";
  ctx.font = "bold 18px 'Cormorant Garamond', serif";
  ctx.fillText("DECEMBER 2026 · AHMEDABAD", width / 2, 890);

  ctx.fillStyle = "#888888";
  ctx.font = "12px sans-serif";
  ctx.fillText("We look forward to celebrating with you and your family", width / 2, 920);

  // Trigger download
  const link = document.createElement("a");
  link.download = options.filename;
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
