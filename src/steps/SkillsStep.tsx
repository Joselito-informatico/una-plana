import { useRef, useState } from 'react';
import { LANGUAGE_LEVELS, newLanguage, type Language, type LanguageLevel } from '../domain/cv';
import { useCv } from '../store/useCv';
import { TextField } from '../ui/fields';
import { CloseIcon, PlusIcon } from '../ui/icons';
import { ItemList } from '../ui/ItemList';

const IDEAS = ['Excel', 'Word', 'Atención de público', 'Manejo de caja', 'Ventas', 'Inventario', 'Licencia clase B', 'Redes sociales', 'Cocina', 'Soldadura', 'Cuidado de personas', 'Grúa horquilla'];

export function SkillsStep() {
  const skills = useCv((s) => s.cv.skills);
  const languages = useCv((s) => s.cv.languages);
  const change = useCv((s) => s.change);
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLDivElement>(null);

  const same = (a: string, b: string) => a.toLocaleLowerCase('es') === b.toLocaleLowerCase('es');
  const add = (names: string[]) => change((cv) => ({
    ...cv,
    skills: names.map((n) => n.trim()).filter(Boolean)
      .reduce((list, n) => (list.some((s) => same(s, n)) ? list : [...list, n]), cv.skills),
  }));
  const commit = () => { add(draft.split(',')); setDraft(''); };
  const focusInput = () => inputRef.current?.querySelector('input')?.focus();
  const ideas = IDEAS.filter((idea) => !skills.some((s) => same(s, idea)));

  return (
    <>
      <form className="add-row" onSubmit={(e) => { e.preventDefault(); commit(); }}>
        <div ref={inputRef}>
          <TextField label="¿Qué sabes hacer?" hint="Escribe una y aprieta Agregar. Programas, máquinas, licencias, oficios." value={draft} onValue={setDraft} onBlur={() => { if (draft.includes(',')) commit(); }} />
        </div>
        <button className="button button-soft" disabled={!draft.trim()}>Agregar</button>
      </form>
      {skills.length > 0 && (
        <ul className="chips" aria-label="Tus habilidades">
          {skills.map((skill) => (
            <li key={skill}>
              <button type="button" className="chip chip-on" aria-label={`Quitar ${skill}`} onClick={() => { change((cv) => ({ ...cv, skills: cv.skills.filter((s) => s !== skill) })); focusInput(); }}>
                {skill} <CloseIcon />
              </button>
            </li>
          ))}
        </ul>
      )}
      {ideas.length > 0 && (
        <>
          <p className="hint" id="ideas">¿Alguna de estas? Toca solo las que de verdad manejas.</p>
          <ul className="chips" aria-labelledby="ideas">
            {ideas.map((idea) => (
              <li key={idea}><button type="button" className="chip" onClick={() => { add([idea]); focusInput(); }}><PlusIcon /> {idea}</button></li>
            ))}
          </ul>
        </>
      )}
      <h2 className="sub">Idiomas</h2>
      <p className="hint">El español no hace falta ponerlo, salvo que postules fuera del país.</p>
      <ItemList<Language>
        items={languages}
        onItems={(update) => change((cv) => ({ ...cv, languages: update(cv.languages) }))}
        create={newLanguage}
        addLabel="Agregar un idioma"
        addMoreLabel="Agregar otro idioma"
        removedText="Quitaste un idioma"
        summary={(l) => ({ title: l.name.trim() || 'Idioma sin nombre', detail: l.level })}
      >
        {(language, set) => (
          <div className="pair">
            <TextField label="Idioma" value={language.name} onValue={(name) => set({ name })} />
            <div className="field">
              <label htmlFor={`nivel-${language.id}`}>Nivel</label>
              <select id={`nivel-${language.id}`} value={language.level} onChange={(e) => set({ level: e.target.value as LanguageLevel })}>
                {LANGUAGE_LEVELS.map((level) => <option key={level}>{level}</option>)}
              </select>
            </div>
          </div>
        )}
      </ItemList>
    </>
  );
}
