import { pdf } from '@react-pdf/renderer';
import type { Cv } from '../domain/cv';
import { countPages } from './countPages';
import { CvDocument } from './CvDocument';
import { registerFonts } from './fonts';

registerFonts();

/** Este módulo pesa bastante: se carga recién al llegar al último paso (ver steps/DownloadStep). */
export async function createPdf(cv: Cv): Promise<{ blob: Blob; pages: number }> {
  const blob = await pdf(<CvDocument cv={cv} />).toBlob();
  const source = new TextDecoder('latin1').decode(await blob.arrayBuffer());
  return { blob, pages: countPages(source) };
}
