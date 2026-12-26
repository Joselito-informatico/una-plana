import { newJob, type Job } from '../domain/cv';
import { jobDates } from '../domain/format';
import { useCv } from '../store/useCv';
import { Checkbox, MonthYearField, TextArea, TextField } from '../ui/fields';
import { ItemList } from '../ui/ItemList';

export function JobsStep() {
  const jobs = useCv((s) => s.cv.jobs);
  const noExperience = useCv((s) => s.cv.noExperience);
  const change = useCv((s) => s.change);

  return (
    <>
      <ItemList<Job>
        items={jobs}
        onItems={(update) => change((cv) => ({ ...cv, jobs: update(cv.jobs) }))}
        create={newJob}
        addLabel="Agregar un trabajo"
        addMoreLabel="Agregar otro trabajo"
        removedText="Quitaste un trabajo"
        summary={(j) => ({ title: j.role.trim() || 'Trabajo sin cargo', detail: [j.company.trim(), jobDates(j)].filter(Boolean).join(', ') })}
      >
        {(job, set) => (
          <>
            <TextField label="¿Cuál era tu cargo?" value={job.role} onValue={(role) => set({ role })} />
            <TextField label="¿Dónde?" hint="La empresa, la institución o «por mi cuenta»." value={job.company} onValue={(company) => set({ company })} />
            <div className="pair">
              <MonthYearField label="Empezaste en" value={job.start} onValue={(start) => set({ start })} />
              {!job.current && <MonthYearField label="Terminaste en" value={job.end} onValue={(end) => set({ end })} />}
            </div>
            <Checkbox checked={job.current} onValue={(current) => set({ current, end: current ? null : job.end })}>Sigo trabajando ahí</Checkbox>
            <TextArea
              label="¿Qué hacías?"
              hint="Una cosa por línea. Si te acuerdas de algún número, ponlo: cuántas personas atendías, cuánta gente había en tu equipo."
              value={job.tasks} onValue={(tasks) => set({ tasks })}
            />
          </>
        )}
      </ItemList>
      <p className="note">No importa en qué orden los agregues. En la hoja queda primero el más reciente.</p>
      {jobs.length === 0 && (
        <>
          <Checkbox checked={noExperience} onValue={(v) => change((cv) => ({ ...cv, noExperience: v }))}>Todavía no tengo experiencia</Checkbox>
          {noExperience && (
            <p className="note note-strong">No hay problema: tus estudios van a quedar primero. Si hiciste una práctica, un voluntariado, trabajos de verano o vendes algo por tu cuenta, agrégalo aquí, porque también cuenta.</p>
          )}
        </>
      )}
    </>
  );
}
