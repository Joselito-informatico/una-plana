import type { Cv } from './cv';
import { isBefore, isEmail, taskLines } from './format';
import type { StepId } from './steps';

export type Notice = { id: string; kind: 'falta' | 'mejora'; text: string; step: StepId };

const EMPTY_PHRASES = [
  'proactivo', 'proactiva', 'trabajo en equipo', 'trabajo bajo presión', 'orientado a resultados',
  'orientada a resultados', 'responsable', 'dinámico', 'dinámica', 'con ganas de aprender',
];
const RUT = /\b\d{1,2}\.?\d{3}\.?\d{3}-[\dkK]\b/;

/**
 * Revisa el currículum con reglas fijas. Solo avisa: nunca escribe por la persona ni propone logros,
 * porque lo que dice un currículum tiene que ser verdad.
 */
export function reviewCv(cv: Cv): Notice[] {
  const notices: Notice[] = [];
  const add = (kind: Notice['kind'], id: string, step: StepId, text: string) =>
    notices.push({ id, kind, step, text });
  const { fullName, email, phone, headline } = cv.personal;

  if (!fullName.trim()) add('falta', 'nombre', 'datos', 'Falta tu nombre.');
  if (!email.trim() && !phone.trim()) {
    add('falta', 'contacto', 'datos', 'Falta un correo o un teléfono para que te puedan llamar.');
  }
  if (email.trim() && !isEmail(email)) {
    add('falta', 'correo', 'datos', `Revisa tu correo: «${email.trim()}» parece incompleto.`);
  }
  if (!headline.trim()) add('mejora', 'titular', 'datos', 'Agrega a qué te dedicas. Es lo segundo que leen después de tu nombre.');

  if (!cv.jobs.length && !cv.noExperience) {
    add('falta', 'sin-trabajos', 'experiencia', 'No has agregado experiencia. Si todavía no tienes, márcalo en ese paso.');
  }
  for (const job of cv.jobs) {
    const name = job.role.trim() || job.company.trim() || 'un trabajo sin nombre';
    if (!job.role.trim()) add('falta', `cargo-${job.id}`, 'experiencia', `Falta el cargo en «${name}».`);
    if (!job.start) add('falta', `inicio-${job.id}`, 'experiencia', `Falta cuándo empezaste en «${name}».`);
    else if (!job.current && !job.end) add('falta', `termino-${job.id}`, 'experiencia', `Falta cuándo terminaste en «${name}», o marca que sigues ahí.`);
    else if (!job.current && job.end && isBefore(job.end, job.start)) {
      add('falta', `fechas-${job.id}`, 'experiencia', `En «${name}» la fecha de término es anterior a la de inicio.`);
    }
    const lines = taskLines(job.tasks);
    if (!lines.length) add('mejora', `tareas-${job.id}`, 'experiencia', `Cuenta qué hacías en «${name}».`);
    else if (lines.some((l) => l.length > 220)) {
      add('mejora', `largo-${job.id}`, 'experiencia', `En «${name}» hay una tarea muy larga. Sepárala en dos líneas.`);
    }
  }
  const allLines = cv.jobs.flatMap((j) => taskLines(j.tasks));
  if (allLines.length && !allLines.some((l) => /\d/.test(l))) {
    add('mejora', 'numeros', 'experiencia', 'Ninguna tarea tiene un número. Si te acuerdas de alguno real (personas atendidas, tamaño del equipo, ventas), agrégalo.');
  }

  if (!cv.studies.length) add('falta', 'sin-estudios', 'estudios', 'No has agregado estudios. La enseñanza media también cuenta.');
  for (const study of cv.studies) {
    if (!study.title.trim()) add('falta', `estudio-${study.id}`, 'estudios', 'Hay un estudio sin nombre.');
    if (!study.current && study.startYear && study.endYear && study.endYear < study.startYear) {
      add('falta', `anios-${study.id}`, 'estudios', `En «${study.title.trim() || 'un estudio'}» el año de término es anterior al de inicio.`);
    }
  }
  if (!cv.skills.length) add('mejora', 'habilidades', 'habilidades', 'Agrega algunas habilidades: programas, máquinas, licencias o lo que sepas hacer.');

  const summary = cv.summary.trim();
  if (summary.length > 600) add('mejora', 'resumen-largo', 'presentacion', 'Tu presentación es larga. Con tres o cuatro líneas basta.');
  const phrase = EMPTY_PHRASES.find((p) => new RegExp(`(^|[^\\p{L}])${p}($|[^\\p{L}])`, 'iu').test(summary));
  if (phrase) add('mejora', 'frase', 'presentacion', `«${phrase}» lo escribe casi todo el mundo. Cámbialo por algo que hayas hecho.`);

  const everything = [summary, headline, fullName, ...allLines].join('\n');
  if (RUT.test(everything)) add('mejora', 'rut', 'datos', 'Hay un RUT escrito. No hace falta para postular y es mejor no repartirlo.');

  return notices.sort((a, b) => Number(a.kind === 'mejora') - Number(b.kind === 'mejora'));
}
