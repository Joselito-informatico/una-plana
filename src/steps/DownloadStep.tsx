import { useEffect, useRef, useState } from 'react';
import { ACCENTS, DESIGN_IDS, PAPER_SIZES, type Cv } from '../domain/cv';
import { pdfName } from '../domain/format';
import { fromBackup, toBackup } from '../domain/parseCv';
import { DESIGNS, PAPER } from '../sheet/designs';
import { SheetPreview } from '../sheet/SheetPreview';
import { replaceWithUndo, useCv } from '../store/useCv';
import { saveFile, shrinkPhoto } from '../ui/files';
import { toast } from '../ui/toast';

const loadPdf = () => import('../pdf/createPdf');

export function DownloadStep() {
  const cv = useCv((s) => s.cv);
  const change = useCv((s) => s.change);
  const [busy, setBusy] = useState(false);
  const photoRef = useRef<HTMLInputElement>(null);
  const backupRef = useRef<HTMLInputElement>(null);
  const setStyle = (patch: Partial<Cv['style']>) => change((c) => ({ ...c, style: { ...c.style, ...patch } }));
  const setPhoto = (photo: string) => change((c) => ({ ...c, personal: { ...c.personal, photo } }));

  // Se adelanta la carga del generador para que el botón responda rápido.
  useEffect(() => { loadPdf().catch(() => undefined); }, []);

  async function download() {
    if (!cv.personal.fullName.trim()) {
      toast.error('Escribe tu nombre antes de descargar.');
      return;
    }
    setBusy(true);
    try {
      const { createPdf } = await loadPdf();
      const { blob, pages } = await createPdf(cv);
      saveFile(blob, pdfName(cv.personal.fullName));
      if (pages === 1) toast.ok('Listo, tu currículum se descargó y cabe en una plana.');
      else toast.info(`Tu currículum se descargó y ocupa ${pages} planas. Si puedes, acórtalo a una.`);
    } catch {
      toast.error('No pudimos crear el PDF. Revisa tu conexión y vuelve a intentarlo.', { label: 'Reintentar', run: () => void download() });
    } finally {
      setBusy(false);
    }
  }

  async function pickPhoto(file: File | undefined) {
    if (!file) return;
    try {
      setPhoto(await shrinkPhoto(file));
      toast.ok('Foto agregada.');
    } catch {
      toast.error('No pudimos abrir esa imagen. Prueba con una foto JPG o PNG.');
    }
  }

  async function openBackup(file: File | undefined) {
    if (!file) return;
    const saved = fromBackup(await file.text());
    if (saved) replaceWithUndo(saved, 'Abrimos tu copia.');
    else toast.error('Ese archivo no es una copia de Una Plana. Tu currículum quedó como estaba.');
  }

  return (
    <>
      <fieldset className="designs">
        <legend>Elige un diseño</legend>
        {DESIGN_IDS.map((id) => (
          <label key={id} className="design">
            <input type="radio" name="design" checked={cv.style.design === id} onChange={() => setStyle({ design: id })} />
            <span className="design-card">
              <span className="design-thumb" aria-hidden="true"><SheetPreview cv={{ ...cv, style: { ...cv.style, design: id } }} label="" /></span>
              <b>{DESIGNS[id].label}</b>
              <small>{DESIGNS[id].hint}</small>
            </span>
          </label>
        ))}
      </fieldset>

      <div className="pair">
        <fieldset className="colors">
          <legend>Color</legend>
          {ACCENTS.map(({ value, name }) => (
            <label key={value} title={name}>
              <input type="radio" name="accent" aria-label={name} checked={cv.style.accent === value} onChange={() => setStyle({ accent: value })} />
              <span style={{ background: value }} />
            </label>
          ))}
        </fieldset>
        <div className="field">
          <label htmlFor="paper">Tamaño de la hoja</label>
          <select id="paper" value={cv.style.paper} onChange={(e) => setStyle({ paper: e.target.value === 'a4' ? 'a4' : 'carta' })}>
            {PAPER_SIZES.map((id) => <option key={id} value={id}>{PAPER[id].label}</option>)}
          </select>
        </div>
      </div>

      <button type="button" className="button button-primary button-big" aria-disabled={busy} onClick={() => { if (!busy) void download(); }}>
        {busy ? 'Preparando tu PDF…' : 'Descargar PDF'}
      </button>

      <details className="more">
        <summary>Foto y copia de seguridad</summary>
        <div className="more-in">
          <div>
            <h2>Foto</h2>
            <p className="hint">Agrégala solo si el aviso la pide.</p>
            <input ref={photoRef} type="file" accept="image/*" hidden aria-label="Archivo de la foto" onChange={(e) => { void pickPhoto(e.target.files?.[0]); e.target.value = ''; }} />
            <button type="button" className="button button-soft" onClick={() => photoRef.current?.click()}>{cv.personal.photo ? 'Cambiar foto' : 'Agregar foto'}</button>
            {cv.personal.photo && (
              <button type="button" className="text-button" onClick={() => { const photo = cv.personal.photo; setPhoto(''); toast.info('Quitaste la foto', { label: 'Deshacer', run: () => setPhoto(photo) }); }}>Quitar foto</button>
            )}
          </div>
          <div>
            <h2>Copia de seguridad</h2>
            <p className="hint">Tu currículum vive en este navegador. Guarda una copia para seguir en otro equipo.</p>
            <input ref={backupRef} type="file" accept=".json,application/json" hidden aria-label="Archivo de la copia" onChange={(e) => { void openBackup(e.target.files?.[0]); e.target.value = ''; }} />
            <button type="button" className="button button-soft" onClick={() => { saveFile(new Blob([toBackup(cv)], { type: 'application/json' }), 'una-plana-copia.json'); toast.ok('Copia guardada en tus descargas.'); }}>Guardar una copia</button>
            <button type="button" className="text-button" onClick={() => backupRef.current?.click()}>Abrir una copia</button>
          </div>
        </div>
      </details>
    </>
  );
}
