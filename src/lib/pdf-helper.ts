/**
 * Bóc tách text từ PDF - Đã sửa lỗi DOMMatrix cho Next.js
 */

export async function extractTextFromPDF(file: File): Promise<string> {
  // Chỉ chạy ở phía Client
  if (typeof window === 'undefined') return '';

  // Nạp động pdfjs-dist để tránh lỗi DOMMatrix trên Server
  const pdfjsLib = await import('pdfjs-dist');
  
  // Thiết lập worker
  pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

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

export function isPDF(file: File): boolean {
  return file.type === 'application/pdf';
}
