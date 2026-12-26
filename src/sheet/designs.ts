import type { DesignId, PaperSize } from '../domain/cv';

/** Medidas en puntos (1/72 de pulgada), las mismas en pantalla y en el PDF. */
export const PAPER: Record<PaperSize, { label: string; width: number; height: number; pdf: 'LETTER' | 'A4' }> = {
  carta: { label: 'Carta', width: 612, height: 792, pdf: 'LETTER' },
  a4: { label: 'A4', width: 595, height: 842, pdf: 'A4' },
};

export type Design = {
  label: string;
  hint: string;
  font: 'sans' | 'serif';
  centered: boolean;
  /** Franja de color detrás del nombre. */
  band: boolean;
  /** Los títulos de sección usan el color elegido. */
  colorTitles: boolean;
};

export const DESIGNS: Record<DesignId, Design> = {
  simple: { label: 'Simple', hint: 'Sirve para cualquier trabajo', font: 'sans', centered: false, band: false, colorTitles: true },
  clasico: { label: 'Clásico', hint: 'Más formal, con letra de libro', font: 'serif', centered: true, band: false, colorTitles: false },
  color: { label: 'Con color', hint: 'Tu nombre sobre una franja', font: 'sans', centered: false, band: true, colorTitles: true },
};

export const SIZE = {
  margin: 48, name: 26, headline: 13, contact: 9.5, section: 12.5, body: 10, line: 1.42,
  sectionGap: 15, entryGap: 9, photo: 66,
};
