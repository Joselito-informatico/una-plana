import { Font } from '@react-pdf/renderer';
import sans400 from './fonts/source-sans-3-400.ttf?url';
import sans600 from './fonts/source-sans-3-600.ttf?url';
import serif400 from './fonts/source-serif-4-400.ttf?url';
import serif600 from './fonts/source-serif-4-600.ttf?url';

/**
 * Son las mismas de Fontsource que usa la vista previa, en TTF: el generador falla con las letras con
 * tilde cuando vienen en WOFF2. Licencia SIL OFL 1.1 (fonts/OFL.txt).
 *
 * `locate` permite que las pruebas lean las fuentes desde el disco.
 */
export function registerFonts(locate: (url: string) => string = (url) => url) {
  Font.register({ family: 'sans', fonts: [{ src: locate(sans400) }, { src: locate(sans600), fontWeight: 600 }] });
  Font.register({ family: 'serif', fonts: [{ src: locate(serif400) }, { src: locate(serif600), fontWeight: 600 }] });
  // Sin guiones al final de la línea: los filtros automáticos leerían palabras cortadas.
  Font.registerHyphenationCallback((word) => [word]);
}
