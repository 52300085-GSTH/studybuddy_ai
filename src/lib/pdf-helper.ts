import * as pdfjsLib from 'pdfjs-dist';

// Configure the worker - this is essential for pdfjs-dist to work
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export interface ExtractedPage {
  pageNumber: number;
  text: string;
}

/**
 * Extracts raw text from a PDF file on the client side.
 * @param file The PDF file object from an input or drag-and-drop
 * @returns A promise that resolves to the full extracted text
 */
export async function extractTextFromPDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  
  let fullText = '';
  const numPages = pdf.numPages;

  for (let i = 1; i <= numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item: any) => item.str)
      .join(' ');
    
    fullText += `--- Page ${i} ---\n${pageText}\n\n`;
  }

  return fullText;
}

/**
 * Validates if the file is a PDF
 */
export function isPDF(file: File): boolean {
  return file.type === 'application/pdf';
}
