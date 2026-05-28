import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";

const root = process.cwd();
const manifestPath = path.join(root, "08_download_manifest", "documents_manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const mdDir = path.join(root, "public", "downloads", "md");
const pdfDir = path.join(root, "public", "downloads", "pdf");

fs.mkdirSync(mdDir, { recursive: true });
fs.mkdirSync(pdfDir, { recursive: true });

function cleanTitle(title) {
  return title.replace(/\bAi\b/g, "AI").replace(/\bCiso\b/g, "CISO").replace(/\bV2 1\b/g, "v2.1");
}

function categoryName(category) {
  return (
    {
      "00_start_here": "Start Here",
      "01_investor": "Investor",
      "02_product": "Product",
      "03_technical": "Technical",
      "04_gtm": "GTM",
      "05_microsite": "Visuals",
      "06_visuals": "Visuals",
      Root: "Root"
    }[category] || category
  );
}

function markdownToPlain(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[a-z]*\n?/gi, "").replace(/```/g, ""))
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*/g, "")
    .replace(/\|/g, "  ")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function writePdf(docInfo, markdown, outPath) {
  const pdf = new PDFDocument({ size: "LETTER", margin: 54, bufferPages: true });
  const stream = fs.createWriteStream(outPath);
  pdf.pipe(stream);

  pdf.font("Helvetica-Bold").fontSize(22).fillColor("#07152C").text(cleanTitle(docInfo.title), {
    lineGap: 4
  });
  pdf.moveDown(0.4);
  pdf.font("Helvetica").fontSize(9).fillColor("#64748B").text(`Pedigree confidential document | ${categoryName(docInfo.category)}`);
  pdf.moveDown(1.2);

  const lines = markdownToPlain(markdown).split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      pdf.moveDown(0.55);
      continue;
    }

    const isHeading = /^([A-Z][A-Za-z0-9 /&().:+-]{2,80})$/.test(trimmed) && trimmed.length < 90;
    if (isHeading) {
      pdf.moveDown(0.25);
      pdf.font("Helvetica-Bold").fontSize(13).fillColor("#07152C").text(trimmed, { lineGap: 2 });
    } else {
      pdf.font("Helvetica").fontSize(10).fillColor("#172033").text(trimmed, { lineGap: 3 });
    }

    if (pdf.y > 720) pdf.addPage();
  }

  const pages = pdf.bufferedPageRange();
  for (let i = 0; i < pages.count; i++) {
    pdf.switchToPage(i);
    pdf.font("Helvetica").fontSize(8).fillColor("#94A3B8").text(`Pedigree | ${i + 1}`, 54, 742, {
      align: "right"
    });
  }

  pdf.end();
  return new Promise((resolve) => stream.on("finish", resolve));
}

const generated = [];
for (const entry of manifest) {
  const source = path.join(root, entry.relativePath);
  const markdown = fs.readFileSync(source, "utf8");
  const id = entry.id;
  const mdOut = path.join(mdDir, `${id}.md`);
  const pdfOut = path.join(pdfDir, `${id}.pdf`);

  fs.writeFileSync(mdOut, markdown);
  await writePdf(entry, markdown, pdfOut);

  generated.push({
    id,
    title: cleanTitle(entry.title),
    category: categoryName(entry.category),
    sourcePath: entry.relativePath,
    markdownPath: `/downloads/md/${id}.md`,
    pdfPath: `/downloads/pdf/${id}.pdf`
  });
}

fs.writeFileSync(
  path.join(root, "public", "downloads", "documents.json"),
  JSON.stringify(generated, null, 2)
);

console.log(`Prepared ${generated.length} Markdown files and PDFs.`);
