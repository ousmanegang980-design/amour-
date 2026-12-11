import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export const OFFICIAL_PDF_URL =
  '/assets/aistudio/Ce_n__tait_pas_de_l_amour_mais_du_contr_le.officiel_23d546ab.pdf';

interface RenderedPageResult {
  dataUrl: string;
  width: number;
  height: number;
}

let pdfDocumentPromise: Promise<pdfjsLib.PDFDocumentProxy> | null = null;
const pageCache = new Map<string, Promise<RenderedPageResult>>();
const cropCache = new Map<string, Promise<string>>();

export function getPdfDocument(): Promise<pdfjsLib.PDFDocumentProxy> {
  if (!pdfDocumentPromise) {
    const loadingTask = pdfjsLib.getDocument({
      url: OFFICIAL_PDF_URL,
      withCredentials: false,
    });
    pdfDocumentPromise = loadingTask.promise.catch((err) => {
      pdfDocumentPromise = null;
      throw err;
    });
  }
  return pdfDocumentPromise;
}

export async function renderPdfPage(
  pageNumber: number,
  scale = 1.6
): Promise<RenderedPageResult> {
  const key = `${pageNumber}@${scale}`;
  const cached = pageCache.get(key);
  if (cached) {
    return cached;
  }

  const promise = (async () => {
    const pdf = await getPdfDocument();
    const clampedPage = Math.max(1, Math.min(pageNumber, pdf.numPages));
    const page = await pdf.getPage(clampedPage);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Canvas 2D context unavailable');
    }

    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);

    await page.render({
      canvasContext: context,
      viewport,
      canvas,
    }).promise;

    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    return {
      dataUrl,
      width: canvas.width,
      height: canvas.height,
    };
  })().catch((err) => {
    pageCache.delete(key);
    throw err;
  });

  pageCache.set(key, promise);
  return promise;
}

export interface NormalizedCropRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export async function extractPdfCrop(
  pageNumber: number,
  rect: NormalizedCropRect,
  scale = 2.2
): Promise<string> {
  const key = `crop:${pageNumber}:${rect.x}:${rect.y}:${rect.w}:${rect.h}@${scale}`;
  const cached = cropCache.get(key);
  if (cached) {
    return cached;
  }

  const promise = (async () => {
    const pdf = await getPdfDocument();
    const page = await pdf.getPage(pageNumber);
    const viewport = page.getViewport({ scale });

    const fullCanvas = document.createElement('canvas');
    const fullCtx = fullCanvas.getContext('2d');
    if (!fullCtx) {
      throw new Error('Canvas 2D context unavailable');
    }

    fullCanvas.width = Math.floor(viewport.width);
    fullCanvas.height = Math.floor(viewport.height);

    await page.render({
      canvasContext: fullCtx,
      viewport,
      canvas: fullCanvas,
    }).promise;

    const sx = Math.floor(fullCanvas.width * rect.x);
    const sy = Math.floor(fullCanvas.height * rect.y);
    const sw = Math.floor(fullCanvas.width * rect.w);
    const sh = Math.floor(fullCanvas.height * rect.h);

    const cropCanvas = document.createElement('canvas');
    cropCanvas.width = Math.max(1, sw);
    cropCanvas.height = Math.max(1, sh);
    const cropCtx = cropCanvas.getContext('2d');
    if (!cropCtx) {
      throw new Error('Crop canvas 2D context unavailable');
    }

    cropCtx.drawImage(fullCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
    return cropCanvas.toDataURL('image/jpeg', 0.92);
  })().catch((err) => {
    cropCache.delete(key);
    throw err;
  });

  cropCache.set(key, promise);
  return promise;
}

// Exact normalized rectangles inside the real PDF pages
export const PDF_CROPS = {
  // Full book cover card from Page 1 (flush edges for the 3D mockup)
  bookCoverCard: { x: 0.114, y: 0.088, w: 0.80, h: 0.82 },
  // Sunlit armchair & eucalyptus branches photo on Page 4
  armchairPhoto: { x: 0.122, y: 0.348, w: 0.785, h: 0.312 },
  // Open handmade journal, pencil & ceramic cup photo on Page 13
  journalPhoto: { x: 0.122, y: 0.392, w: 0.785, h: 0.344 },
} as const;
