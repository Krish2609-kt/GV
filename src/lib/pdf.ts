// src/lib/pdf.ts
import type { ParseError } from '@/types';
import * as pdfjsLib from 'pdfjs-dist';

// Tell pdf.js to use its internal worker
import pdfWorker from 'pdfjs-dist/build/pdf.worker?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export type ExtractProgress = (page: number, total: number) => void;

export async function extractPdfText(
  file: File,
  onProgress?: ExtractProgress
): Promise<{ text: string; pages: number }> {
  const MAX_SIZE = 15 * 1024 * 1024; // 15MB
  if (file.size > MAX_SIZE) {
    const err: ParseError = { code: 'TOO_LARGE', message: 'File exceeds 15MB limit.' };
    throw err;
  }
  if (!file.type?.includes('pdf')) {
    const err: ParseError = { code: 'NOT_PDF', message: 'Only PDF files are allowed.' };
    throw err;
  }

  const arrayBuffer = await file.arrayBuffer();
  let pdf: pdfjsLib.PDFDocumentProxy;

  try {
    pdf = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
  } catch (e: any) {
    const msg = String(e?.message || e);
    if (/password/i.test(msg)) throw { code: 'ENCRYPTED', message: 'PDF is password-protected.' } as ParseError;
    if (/Invalid PDF structure|Format Error|Unexpected/i.test(msg))
      throw { code: 'CORRUPT', message: 'The PDF appears to be corrupted.' } as ParseError;
    throw { code: 'UNKNOWN', message: 'Failed to open PDF.' } as ParseError;
  }

  const total = pdf.numPages;
  let fullText = '';

  for (let i = 1; i <= total; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map((it: any) => it.str).filter(Boolean) as string[];
    fullText += strings.join(' ') + '\n';
    onProgress?.(i, total);
  }

  const text = fullText.replace(/\s+\n/g, '\n').trim();
  if (!text) {
    throw { code: 'NO_TEXT', message: 'No extractable text found. Is this a scanned (image-only) PDF?' } as ParseError;
  }

  return { text, pages: total };
}
