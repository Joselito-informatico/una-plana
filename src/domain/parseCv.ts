import {
  ACCENTS, DESIGN_IDS, emptyCv, LANGUAGE_LEVELS, newId, PAPER_SIZES,
  type Course, type Cv, type Job, type Language, type MonthYear, type Study,
} from './cv';

type Raw = Record<string, unknown>;

const isObject = (v: unknown): v is Raw => typeof v === 'object' && v !== null && !Array.isArray(v);
const object = (v: unknown): Raw => (isObject(v) ? v : {});
const text = (v: unknown) => (typeof v === 'string' ? v.slice(0, 5000) : '');
const flag = (v: unknown) => v === true;
const year = (v: unknown) =>
  typeof v === 'number' && Number.isInteger(v) && v >= 1940 && v <= 2100 ? v : null;
const oneOf = <T extends string>(options: readonly T[], v: unknown, fallback: T): T =>
  options.includes(v as T) ? (v as T) : fallback;

function monthYear(v: unknown): MonthYear | null {
  const raw = object(v);
  const y = year(raw.year);
  const m = raw.month;
  if (y === null || typeof m !== 'number' || !Number.isInteger(m) || m < 1 || m > 12) return null;
  return { month: m, year: y };
}

function list<T>(v: unknown, read: (raw: Raw, id: string) => T): T[] {
  if (!Array.isArray(v)) return [];
  const seen = new Set<string>();
  return v.filter(isObject).slice(0, 60).map((raw) => {
    // Un id repetido haría que editar un trabajo cambiara otro.
    const own = text(raw.id);
    const id = own && !seen.has(own) ? own : newId();
    seen.add(id);
    return read(raw, id);
  });
}

const readJob = (raw: Raw, id: string): Job => ({
  id, role: text(raw.role), company: text(raw.company), start: monthYear(raw.start),
  end: monthYear(raw.end), current: flag(raw.current), tasks: text(raw.tasks),
});
const readStudy = (raw: Raw, id: string): Study => ({
  id, title: text(raw.title), place: text(raw.place), startYear: year(raw.startYear),
  endYear: year(raw.endYear), current: flag(raw.current),
});
const readCourse = (raw: Raw, id: string): Course => ({
  id, name: text(raw.name), place: text(raw.place), year: year(raw.year),
});
const readLanguage = (raw: Raw, id: string): Language => ({
  id, name: text(raw.name), level: oneOf(LANGUAGE_LEVELS, raw.level, 'Intermedio'),
});

/**
 * Convierte cualquier cosa (un archivo abierto por la persona o lo guardado en el navegador) en un
 * currículum válido. Lo que falta o viene mal queda vacío: la app nunca recibe datos a medias.
 */
export function parseCv(input: unknown): Cv {
  const base = emptyCv();
  const raw = object(input);
  const personal = object(raw.personal);
  const style = object(raw.style);
  const photo = typeof personal.photo === 'string' ? personal.photo : '';
  return {
    personal: {
      fullName: text(personal.fullName),
      headline: text(personal.headline),
      email: text(personal.email),
      phone: text(personal.phone),
      city: text(personal.city),
      link: text(personal.link),
      photo: /^data:image\/(jpeg|png);base64,/.test(photo) ? photo : '',
    },
    noExperience: flag(raw.noExperience),
    jobs: list(raw.jobs, readJob),
    studies: list(raw.studies, readStudy),
    courses: list(raw.courses, readCourse),
    skills: Array.isArray(raw.skills)
      ? [...new Set(raw.skills.map((s) => text(s).trim()).filter(Boolean))].slice(0, 60)
      : [],
    languages: list(raw.languages, readLanguage),
    summary: text(raw.summary),
    style: {
      design: oneOf(DESIGN_IDS, style.design, base.style.design),
      accent: oneOf(ACCENTS.map((a) => a.value), style.accent, ACCENTS[0].value),
      paper: oneOf(PAPER_SIZES, style.paper, base.style.paper),
    },
  };
}

const BACKUP_KIND = 'una-plana';

export const toBackup = (cv: Cv) => JSON.stringify({ kind: BACKUP_KIND, version: 1, cv }, null, 2);

/** Lee una copia guardada. Devuelve `null` si el archivo no es una copia de Una Plana. */
export function fromBackup(content: string): Cv | null {
  try {
    const raw = object(JSON.parse(content));
    return raw.kind === BACKUP_KIND && isObject(raw.cv) ? parseCv(raw.cv) : null;
  } catch {
    return null;
  }
}
