import { newCourse, newStudy, type Course, type Study } from '../domain/cv';
import { studyDates } from '../domain/format';
import { useCv } from '../store/useCv';
import { Checkbox, TextField, YearField } from '../ui/fields';
import { ItemList } from '../ui/ItemList';

export function StudiesStep() {
  const studies = useCv((s) => s.cv.studies);
  const courses = useCv((s) => s.cv.courses);
  const change = useCv((s) => s.change);

  return (
    <>
      <ItemList<Study>
        items={studies}
        onItems={(update) => change((cv) => ({ ...cv, studies: update(cv.studies) }))}
        create={newStudy}
        addLabel="Agregar un estudio"
        addMoreLabel="Agregar otro estudio"
        removedText="Quitaste un estudio"
        summary={(s) => ({ title: s.title.trim() || 'Estudio sin nombre', detail: [s.place.trim(), studyDates(s)].filter(Boolean).join(', ') })}
      >
        {(study, set) => (
          <>
            <TextField label="¿Qué estudiaste?" hint="Una carrera, un oficio o la enseñanza media." value={study.title} onValue={(title) => set({ title })} />
            <TextField label="¿Dónde?" value={study.place} onValue={(place) => set({ place })} />
            <div className="pair">
              <YearField label="Año de inicio" value={study.startYear} onValue={(startYear) => set({ startYear })} />
              {!study.current && <YearField label="Año de término" value={study.endYear} onValue={(endYear) => set({ endYear })} />}
            </div>
            <Checkbox checked={study.current} onValue={(current) => set({ current, endYear: current ? null : study.endYear })}>Sigo estudiando</Checkbox>
          </>
        )}
      </ItemList>
      <h2 className="sub">Cursos y certificados</h2>
      <p className="hint">Solo los que tengan que ver con el trabajo que buscas. Puedes dejarlo vacío.</p>
      <ItemList<Course>
        items={courses}
        onItems={(update) => change((cv) => ({ ...cv, courses: update(cv.courses) }))}
        create={newCourse}
        addLabel="Agregar un curso"
        addMoreLabel="Agregar otro curso"
        removedText="Quitaste un curso"
        summary={(c) => ({ title: c.name.trim() || 'Curso sin nombre', detail: [c.place.trim(), c.year].filter(Boolean).join(', ') })}
      >
        {(course, set) => (
          <>
            <TextField label="Nombre del curso" value={course.name} onValue={(name) => set({ name })} />
            <div className="pair">
              <TextField label="¿Quién lo dio?" value={course.place} onValue={(place) => set({ place })} />
              <YearField label="Año" value={course.year} onValue={(year) => set({ year })} />
            </div>
          </>
        )}
      </ItemList>
    </>
  );
}
