import { hasContent, type Cv } from '../domain/cv';
import { EXAMPLE_CV } from '../domain/example';
import { useCv } from '../store/useCv';
import { SheetPreview } from './SheetPreview';

const PAGE_SIZE: Record<Cv['style']['paper'], string> = { carta: 'letter', a4: 'A4' };

/**
 * Lo único que sale al imprimir desde el navegador (Ctrl+P): la hoja, sin la página que la rodea.
 * En la portada, si todavía no hay nada escrito, se imprime el ejemplo que se está viendo.
 */
export function PrintSheet({ onWelcome }: { onWelcome: boolean }) {
  const own = useCv((s) => s.cv);
  const cv = onWelcome && !hasContent(own) ? EXAMPLE_CV : own;
  return (
    <div className="print-only" aria-hidden="true">
      {/* El tamaño va aquí porque @page no acepta variables de CSS. */}
      <style>{`@page { size: ${PAGE_SIZE[cv.style.paper]}; margin: 36pt 0; } @page :first { margin-top: 0; }`}</style>
      <SheetPreview cv={cv} label="" />
    </div>
  );
}
