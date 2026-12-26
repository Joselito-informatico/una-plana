import type { Cv } from '../domain/cv';
import { jobDates, sortJobs, sortStudies, studyDates, taskLines } from '../domain/format';

export type SheetEntry = { id: string; title: string; subtitle: string; date: string; lines: string[] };
export type SheetSection = { id: string; title: string; text?: string; entries?: SheetEntry[] };
export type Sheet = { name: string; headline: string; contact: string[]; photo: string; sections: SheetSection[] };

/**
 * Contenido de la hoja, ya ordenado y sin nada vacío. La vista previa y el PDF dibujan esto mismo:
 * así no pueden mostrar cosas distintas.
 */
export function toSheet(cv: Cv): Sheet {
  const { fullName, headline, email, phone, city, link, photo } = cv.personal;
  const section = (id: string, title: string, entries: SheetEntry[]): SheetSection[] =>
    entries.length ? [{ id, title, entries }] : [];

  const jobs = section('experiencia', 'Experiencia', sortJobs(cv.jobs)
    .map((j) => ({ id: j.id, title: j.role.trim(), subtitle: j.company.trim(), date: jobDates(j), lines: taskLines(j.tasks) }))
    .filter((e) => e.title || e.subtitle || e.lines.length));
  const studies = section('estudios', 'Estudios', sortStudies(cv.studies)
    .map((s) => ({ id: s.id, title: s.title.trim(), subtitle: s.place.trim(), date: studyDates(s), lines: [] }))
    .filter((e) => e.title || e.subtitle));
  const courses = section('cursos', 'Cursos', cv.courses
    .map((c) => ({ id: c.id, title: c.name.trim(), subtitle: c.place.trim(), date: c.year ? String(c.year) : '', lines: [] }))
    .filter((e) => e.title));
  const languages = cv.languages.filter((l) => l.name.trim()).map((l) => `${l.name.trim()} (${l.level.toLowerCase()})`);

  return {
    name: fullName.trim(),
    headline: headline.trim(),
    contact: [email, phone, city, link].map((t) => t.trim()).filter(Boolean),
    photo,
    sections: [
      ...(cv.summary.trim() ? [{ id: 'perfil', title: 'Perfil', text: cv.summary.trim() }] : []),
      // Sin experiencia laboral, lo más fuerte son los estudios: van primero.
      ...(jobs.length ? [...jobs, ...studies] : studies),
      ...courses,
      ...(cv.skills.length ? [{ id: 'habilidades', title: 'Habilidades', text: cv.skills.join(', ') }] : []),
      ...(languages.length ? [{ id: 'idiomas', title: 'Idiomas', text: languages.join(', ') }] : []),
    ],
  };
}
