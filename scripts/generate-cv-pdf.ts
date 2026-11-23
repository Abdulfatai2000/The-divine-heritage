import fs from 'fs';
import path from 'path';

// Generate a valid, standard-compliant PDF document for Mr Emmanuel's Curriculum Vitae
function generateCvPdf() {
  const outputDir = path.join(process.cwd(), 'public', 'documents');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, 'mr-emmanuel-curriculum-vitae.pdf');

  // PDF Content Stream with professional layout
  const textContent = `
BT
/F1 22 Tf
50 740 Td
(MR. EMMANUEL) Tj
0 -20 Td
/F2 12 Tf
(Author, Leadership Consultant & Commissioned Ministerial Overseer) Tj
0 -15 Td
/F3 9 Tf
(Lagos, Nigeria | office@thedivineheritage.com | www.thedivineheritage.com) Tj
0 -25 Td
/F1 13 Tf
(EXECUTIVE PROFILE & VOCATIONAL MANDATE) Tj
0 -15 Td
/F3 10 Tf
(A distinguished minister, author, and institutional strategist dedicated to equipping emerging) Tj
0 -13 Td
(and seasoned leaders with generational vision, moral fortitude, and intellectual depth.) Tj
0 -13 Td
(Convener of the Generational Leadership Masterclass and author of landmark volumes including) Tj
0 -13 Td
(Final Year Chronicles, The Rich Beggar, and Get Out of My Head.) Tj
0 -25 Td
/F1 13 Tf
(ACADEMIC & PROFESSIONAL CREDENTIALS) Tj
0 -16 Td
/F1 10 Tf
(- Master of Arts (M.A.) in Transformational Leadership & Governance) Tj
0 -13 Td
/F3 9 Tf
(  Trinity Leadership Institute / University Alliance | Graduated with Distinction, 2020) Tj
0 -16 Td
/F1 10 Tf
(- Bachelor of Science (B.Sc. Hons) in Economics & Public Administration) Tj
0 -13 Td
/F3 9 Tf
(  University of Lagos | First Class Honours, 2016) Tj
0 -16 Td
/F1 10 Tf
(- Postgraduate Diploma in Applied Theology & Christian Ethics) Tj
0 -13 Td
/F3 9 Tf
(  West African Theological Seminary, 2018) Tj
0 -25 Td
/F1 13 Tf
(FELLOWSHIPS & INSTITUTIONAL AFFILIATIONS) Tj
0 -16 Td
/F1 10 Tf
(- Fellow of the Institute of Leadership & Governance (FILG)) Tj
0 -13 Td
/F3 9 Tf
(  Conferred 2023 | Institutional Fellowship Verification Ref: ILG-F-9482) Tj
0 -16 Td
/F1 10 Tf
(- Certified Executive Leadership Coach (CELC)) Tj
0 -13 Td
/F3 9 Tf
(  International Leadership Council, 2021) Tj
0 -16 Td
/F1 10 Tf
(- Senior Member, African Christian Authors & Publishers Guild) Tj
0 -13 Td
/F3 9 Tf
(  Accredited 2022 | Annual Citation for Generational Literary Impact) Tj
0 -25 Td
/F1 13 Tf
(PUBLISHED WORKS & LITERARY DEPOSITS) Tj
0 -16 Td
/F1 10 Tf
(1. Final Year Chronicles: Navigating the Defining Season (2026)) Tj
0 -13 Td
/F3 9 Tf
(   Hardcover & Digital | The Divine Heritage Imprint | ISBN 978-978-980-01-2) Tj
0 -15 Td
/F1 10 Tf
(2. The Rich Beggar: Harnessing Riches Within and Around You (2024)) Tj
0 -13 Td
/F3 9 Tf
(   Paperback & eBook | The Divine Heritage Imprint | ISBN 978-978-981-02-2) Tj
0 -15 Td
/F1 10 Tf
(3. Get Out of My Head: Replacing Internal Struggles with Divine Voice (2023)) Tj
0 -13 Td
/F3 9 Tf
(   Paperback & eBook | The Divine Heritage Imprint | ISBN 978-978-982-03-2) Tj
0 -15 Td
/F1 10 Tf
(4. A Year of Positive Thinking: 365 Daily Contemplations (2023)) Tj
0 -13 Td
/F3 9 Tf
(   Devotional Leatherette | The Divine Heritage Imprint | ISBN 978-978-983-04-2) Tj
0 -25 Td
/F1 13 Tf
(KEYNOTE ENGAGEMENTS & PROGRAMMES CONVENED) Tj
0 -15 Td
/F3 9 Tf
(- Convening Dean: The Generational Leadership Masterclass (Cohorts I - IV, 2024-2026)) Tj
0 -13 Td
(- Keynote Speaker: West African Youth Transition Summit, Eko Hotel (2025)) Tj
0 -13 Td
(- Visiting Lecturer: School of Discipleship & Governance, Grace Assembly (2024)) Tj
ET
`.trim();

  const streamLength = Buffer.byteLength(textContent, 'utf-8');

  // Construct standard PDF 1.4 syntax
  const header = `%PDF-1.4\n%âãÏÓ\n`;

  const obj1 = `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`;
  const obj2 = `2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n`;
  const obj3 = `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>\nendobj\n`;
  const obj4 = `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n`;
  const obj5 = `5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique >>\nendobj\n`;
  const obj6 = `6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`;
  const obj7 = `7 0 obj\n<< /Length ${streamLength} >>\nstream\n${textContent}\nendstream\nendobj\n`;

  let pdfString = header + obj1 + obj2 + obj3 + obj4 + obj5 + obj6 + obj7;

  // Calculate byte offsets for xref table
  const offsets = [
    0,
    header.length,
    header.length + obj1.length,
    header.length + obj1.length + obj2.length,
    header.length + obj1.length + obj2.length + obj3.length,
    header.length + obj1.length + obj2.length + obj3.length + obj4.length,
    header.length + obj1.length + obj2.length + obj3.length + obj4.length + obj5.length,
    header.length + obj1.length + obj2.length + obj3.length + obj4.length + obj5.length + obj6.length,
  ];

  const xrefOffset = pdfString.length;
  let xref = `xref\n0 8\n0000000000 65535 f \n`;
  for (let i = 1; i <= 7; i++) {
    xref += String(offsets[i]).padStart(10, '0') + ` 00000 n \n`;
  }

  const trailer = `trailer\n<< /Size 8 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  pdfString += xref + trailer;

  fs.writeFileSync(outputPath, pdfString, 'utf-8');
  console.log(`[CV PDF Generated Successfully at]: ${outputPath}`);
}

generateCvPdf();

