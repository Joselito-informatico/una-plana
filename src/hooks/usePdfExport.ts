import { useState, useCallback } from 'react';

interface UsePdfExportReturn {
  isExporting: boolean;
  exportPdf:   (previewElementId: string, filename?: string) => Promise<void>;
}

export function usePdfExport(): UsePdfExportReturn {
  const [isExporting, setIsExporting] = useState(false);

  const exportPdf = useCallback(async (previewElementId: string, filename = 'cv') => {
    const element = document.getElementById(previewElementId);
    if (!element) {
      console.error(`[usePdfExport] Element #${previewElementId} not found`);
      return;
    }

    setIsExporting(true);

    const iframe = document.createElement('iframe');
    iframe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;border:none;visibility:hidden;';
    document.body.appendChild(iframe);

    const iframeDoc = iframe.contentDocument!;

    const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"], style'))
      .map((el) => el.outerHTML)
      .join('\n');

    iframeDoc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <title>${filename}</title>
          ${styles}
          <style>
            @page { margin: 0; }
            body { margin: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          </style>
        </head>
        <body>${element.outerHTML}</body>
      </html>
    `);
    iframeDoc.close();

    await new Promise<void>((resolve) => {
      iframe.onload = () => resolve();
      setTimeout(resolve, 800);
    });

    iframe.contentWindow!.focus();
    iframe.contentWindow!.print();

    document.body.removeChild(iframe);
    setIsExporting(false);
  }, []);

  return { isExporting, exportPdf };
}
