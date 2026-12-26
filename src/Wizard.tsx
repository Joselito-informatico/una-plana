import { useEffect, useRef, useState, type ReactNode } from 'react';
import { STEPS, stepIndex, type StepId } from './domain/steps';
import { SheetPreview } from './sheet/SheetPreview';
import { DownloadStep } from './steps/DownloadStep';
import { JobsStep } from './steps/JobsStep';
import { PersonalStep } from './steps/PersonalStep';
import { ReviewStep } from './steps/ReviewStep';
import { SkillsStep } from './steps/SkillsStep';
import { StudiesStep } from './steps/StudiesStep';
import { SummaryStep } from './steps/SummaryStep';
import { useCv } from './store/useCv';
import { Dialog } from './ui/Dialog';
import { goTo } from './useRoute';

const CONTENT: Record<StepId, { title: string; body: ReactNode }> = {
  datos: { title: 'Partamos por ti', body: <PersonalStep /> },
  experiencia: { title: '¿Dónde has trabajado?', body: <JobsStep /> },
  estudios: { title: '¿Qué has estudiado?', body: <StudiesStep /> },
  habilidades: { title: 'Lo que sabes hacer', body: <SkillsStep /> },
  presentacion: { title: 'Una presentación corta', body: <SummaryStep /> },
  revision: { title: 'Démosle una mirada', body: <ReviewStep goTo={goTo} /> },
  descarga: { title: 'Elige el diseño y descárgalo', body: <DownloadStep /> },
};

export function Wizard({ step }: { step: StepId }) {
  const cv = useCv((s) => s.cv);
  const [sheetOpen, setSheetOpen] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const index = stepIndex(step);
  const next = STEPS[index + 1];
  const { title, body } = CONTENT[step];

  // Al cambiar de paso, el lector de pantalla y el teclado parten desde el título nuevo.
  useEffect(() => {
    window.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
    document.title = `${title}, Una Plana`;
  }, [title]);

  return (
    <div className="wizard">
      <header className="top">
        <a className="brand" href="#/">Una Plana</a>
        <nav aria-label="Pasos">
          <p className="progress-text">Paso {index + 1} de {STEPS.length}</p>
          <ol className="progress">
            {STEPS.map((s, i) => (
              <li key={s.id} className={i < index ? 'is-before' : undefined}>
                <a href={`#/${s.id}`} aria-current={s.id === step ? 'step' : undefined}>{s.label}</a>
              </li>
            ))}
          </ol>
        </nav>
      </header>
      <div className="desk">
        <main className="form">
          <h1 ref={titleRef} tabIndex={-1}>{title}</h1>
          <div className="form-body" key={step}>{body}</div>
          <div className="nav-row">
            <button type="button" className="button button-line" onClick={() => goTo(index ? STEPS[index - 1].id : 'inicio')}>Atrás</button>
            <button type="button" className="button button-line only-small" onClick={() => setSheetOpen(true)}>Ver mi hoja</button>
            {next && <button type="button" className="button button-primary" onClick={() => goTo(next.id)}>Seguir</button>}
          </div>
          <p className="saved">Se guarda solo en este navegador.</p>
        </main>
        <aside className="side" aria-label="Tu hoja">
          <SheetPreview cv={cv} label="Vista previa de tu currículum" />
        </aside>
      </div>
      {sheetOpen && (
        <Dialog title="Tu hoja" onClose={() => setSheetOpen(false)}>
          <SheetPreview cv={cv} label="Vista previa de tu currículum" />
        </Dialog>
      )}
    </div>
  );
}
