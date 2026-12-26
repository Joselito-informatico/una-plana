import { useState } from 'react';
import { emptyCv, hasContent } from './domain/cv';
import { EXAMPLE_CV } from './domain/example';
import { SheetPreview } from './sheet/SheetPreview';
import { replaceWithUndo, useCv } from './store/useCv';
import { Dialog } from './ui/Dialog';
import { goTo } from './useRoute';

export function Welcome() {
  const started = useCv((s) => hasContent(s.cv));
  const [example, setExample] = useState(false);
  const start = () => goTo('datos');

  return (
    <main className="welcome">
      <div className="welcome-text">
        <p className="brand">Una Plana</p>
        <h1>Haz tu currículum en una plana</h1>
        <p className="lead">Te preguntamos una cosa a la vez y la hoja se arma sola. Al final la descargas en PDF.</p>
        <div className="welcome-actions">
          <button type="button" className="button button-primary button-big" onClick={start}>{started ? 'Seguir con el mío' : 'Empezar'}</button>
          <button type="button" className="button button-line button-big" onClick={() => setExample(true)}>Ver un ejemplo</button>
        </div>
        {started && (
          <button type="button" className="text-button" onClick={() => { replaceWithUndo(emptyCv(), 'Partimos con una hoja en blanco.'); start(); }}>Empezar uno nuevo</button>
        )}
        <p className="welcome-note">Es gratis y no necesitas cuenta. Lo que escribes queda en tu navegador, no lo recibimos nosotros.</p>
      </div>
      <div className="welcome-sheet">
        <div className="welcome-blank" aria-hidden="true"><SheetPreview cv={emptyCv()} label="" /></div>
        <div className="welcome-written"><SheetPreview cv={EXAMPLE_CV} label="Ejemplo de currículum terminado, de una persona ficticia" /></div>
      </div>
      {example && (
        <Dialog title="Así puede quedar el tuyo" onClose={() => setExample(false)} actions={<button type="button" className="button button-primary" onClick={start}>{started ? 'Seguir con el mío' : 'Hacer el mío'}</button>}>
          <p className="hint">Camila no existe: es un ejemplo.</p>
          <SheetPreview cv={EXAMPLE_CV} label="Currículum de ejemplo de Camila Rojas Fuentes, asistente administrativa" />
        </Dialog>
      )}
    </main>
  );
}
