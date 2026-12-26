import type { CSSProperties } from 'react';
import type { Cv } from '../domain/cv';
import { DESIGNS, PAPER, SIZE } from './designs';
import { toSheet, type SheetSection } from './toSheet';
import './sheet.css';

/** `--pt` vale un punto de la hoja al tamaño en que se esté mostrando (ver sheet.css). */
const pt = (n: number) => `calc(${n} * var(--pt))`;

function Section({ section, color }: { section: SheetSection; color: string }) {
  return (
    <section style={{ marginTop: pt(SIZE.sectionGap) }}>
      <h3 style={{ color, fontSize: pt(SIZE.section), borderBottom: `${pt(0.75)} solid ${color}`, paddingBottom: pt(2), marginBottom: pt(5) }}>
        {section.title}
      </h3>
      {section.text && <p className="sheet-text">{section.text}</p>}
      {section.entries?.map((entry, i) => (
        <div key={entry.id} style={{ marginTop: i ? pt(SIZE.entryGap) : 0 }}>
          <div className="sheet-row">
            <h4>{entry.title || entry.subtitle}</h4>
            {entry.date && <span className="sheet-date">{entry.date}</span>}
          </div>
          {entry.title && entry.subtitle && <p>{entry.subtitle}</p>}
          {entry.lines.length > 0 && (
            <ul style={{ marginTop: pt(2) }}>
              {entry.lines.map((line, n) => <li key={n} style={{ paddingLeft: pt(10) }}>{line}</li>)}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}

/**
 * La hoja en pantalla. Mientras falta contenido se ven los renglones y el margen rojo de una plana de
 * cuaderno, que se van tapando a medida que se llena. Los renglones no salen en el PDF.
 */
export function SheetPreview({ cv, label }: { cv: Cv; label: string }) {
  const sheet = toSheet(cv);
  const design = DESIGNS[cv.style.design];
  const paper = PAPER[cv.style.paper];
  const accent = cv.style.accent;
  const titleColor = design.colorTitles ? accent : '#1D2033';
  const onBand = design.band ? '#FFFFFF' : undefined;

  return (
    <div className="sheet-frame">
      <div
        className={`sheet sheet-${design.font}`}
        role="img"
        aria-label={label}
        style={{
          '--pt': `calc(100cqw / ${paper.width})`,
          minHeight: pt(paper.height),
          fontSize: pt(SIZE.body),
          lineHeight: SIZE.line,
        } as CSSProperties}
      >
        <header
          className={design.centered ? 'sheet-head sheet-centered' : 'sheet-head'}
          style={{
            background: design.band ? accent : undefined,
            color: onBand,
            padding: `${pt(design.band ? 34 : SIZE.margin)} ${pt(SIZE.margin)} ${pt(design.band ? 22 : 0)}`,
          }}
        >
          <div>
            <h2 className={sheet.name ? undefined : 'sheet-ghost'} style={{ fontSize: pt(SIZE.name), color: onBand ?? titleColor }}>
              {sheet.name || 'Tu nombre'}
            </h2>
            {sheet.headline && <p style={{ fontSize: pt(SIZE.headline), marginTop: pt(2) }}>{sheet.headline}</p>}
            {sheet.contact.length > 0 && (
              <p className="sheet-contact" style={{ fontSize: pt(SIZE.contact), marginTop: pt(5) }}>
                {sheet.contact.map((item, i) => <span key={i} style={{ marginRight: pt(design.centered ? 6 : 12), marginLeft: design.centered ? pt(6) : 0 }}>{item}</span>)}
              </p>
            )}
          </div>
          {sheet.photo && <img src={sheet.photo} alt="" style={{ width: pt(SIZE.photo), height: pt(SIZE.photo), borderRadius: pt(6) }} />}
        </header>
        <div style={{ padding: `0 ${pt(SIZE.margin)}` }}>
          {sheet.sections.map((s) => <Section key={s.id} section={s} color={titleColor} />)}
        </div>
        <div className="sheet-lines" aria-hidden="true" />
      </div>
    </div>
  );
}
