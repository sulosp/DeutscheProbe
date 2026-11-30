/**
 * Dump text from a local PDF into private-content/raw/ for proofreading.
 * Usage: npx tsx scripts/extract-pdf-text.ts <file.pdf> <pages>
 * Pages: 1-3 or 2 or 1-2,4
 * The script contains no book text. Output stays in the gitignored private-content folder.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

type TextItem = { str?: string };

type PdfPage = {
  getTextContent: () => Promise<{ items: TextItem[] }>;
  getViewport: (options: { scale: number }) => { width: number; height: number };
  render: (options: { canvasContext: unknown; viewport: unknown; canvas?: unknown }) => { promise: Promise<void> };
};

type PdfDocument = {
  numPages: number;
  getPage: (n: number) => Promise<PdfPage>;
};

function parsePages(spec: string, pageCount: number) {
  const pages = new Set<number>();
  for (const chunk of spec.split(",")) {
    const piece = chunk.trim();
    if (!piece) continue;
    const range = piece.match(/^(\d+)\s*-\s*(\d+)$/);
    if (range) {
      const start = Number(range[1]);
      const end = Number(range[2]);
      if (start < 1 || end < start) throw new Error(`Ungültiger Bereich: ${piece}`);
      for (let page = start; page <= end; page += 1) pages.add(page);
      continue;
    }
    if (/^\d+$/.test(piece)) {
      pages.add(Number(piece));
      continue;
    }
    throw new Error(`Seitenzahl nicht erkannt: ${piece}`);
  }
  const list = [...pages].filter((page) => page >= 1 && page <= pageCount).sort((a, b) => a - b);
  if (list.length === 0) throw new Error("Keine Seite in diesem Bereich.");
  return list;
}

async function openPdf(data: Uint8Array): Promise<PdfDocument> {
  const pdfjs = (await import("pdfjs-dist/legacy/build/pdf.mjs")) as {
    getDocument: (src: { data: Uint8Array; isEvalSupported?: boolean; disableFontFace?: boolean; useSystemFonts?: boolean }) => { promise: Promise<PdfDocument> };
  };
  return pdfjs.getDocument({ data, isEvalSupported: false, disableFontFace: true, useSystemFonts: true }).promise;
}

async function ocrPage(page: PdfPage) {
  try {
    const canvasModule = await import("@napi-rs/canvas");
    const viewport = page.getViewport({ scale: 2 });
    const canvas = canvasModule.createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
    const context = canvas.getContext("2d");
    await page.render({ canvasContext: context, viewport, canvas }).promise;
    const png = canvas.toBuffer("image/png");
    const tesseract = await import("tesseract.js");
    const worker = await tesseract.createWorker("deu", 1, {
      cachePath: path.join(os.tmpdir(), "deutscheprobe-tesseract"),
    });
    try {
      const result = await worker.recognize(png);
      return result.data.text.trim();
    } finally {
      await worker.terminate();
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "OCR nicht verfügbar";
    return `[OCR nicht möglich: ${message}]`;
  }
}

async function main() {
  const filePath = process.argv[2];
  const pagesArg = process.argv[3];
  if (!filePath || !pagesArg) {
    console.error("Aufruf: npx tsx scripts/extract-pdf-text.ts <datei.pdf> <seiten>");
    console.error("Beispiel: npx tsx scripts/extract-pdf-text.ts ./scan.pdf 1-3");
    process.exit(1);
  }
  const absolute = path.resolve(filePath);
  const bytes = new Uint8Array(await readFile(absolute));
  const doc = await openPdf(bytes);
  const pages = parsePages(pagesArg, doc.numPages);
  const chunks: string[] = [];
  for (const pageNumber of pages) {
    const page = await doc.getPage(pageNumber);
    const content = await page.getTextContent();
    const text = content.items
      .map((item) => item.str ?? "")
      .join(" ")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/[ ]{2,}/g, " ")
      .trim();
    const body = text.length > 0 ? text : await ocrPage(page);
    chunks.push(`--- Seite ${pageNumber} ---\n${body || "[kein Text]"}`);
  }
  const outDir = path.resolve("private-content/raw");
  await mkdir(outDir, { recursive: true });
  const base = path.basename(absolute, path.extname(absolute)).replace(/[^\w.-]+/g, "-");
  const label = pages.length === 1 ? `p${pages[0]}` : `p${pages[0]}-${pages[pages.length - 1]}`;
  const outFile = path.join(outDir, `${base}-${label}.txt`);
  await writeFile(outFile, `${chunks.join("\n\n")}\n`, "utf8");
  console.log(outFile);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "PDF konnte nicht gelesen werden.");
  process.exit(1);
});
