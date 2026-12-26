import type { Job, MonthYear, Study } from './cv';

export const MONTHS = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

const capital = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const monthYear = ({ month, year }: MonthYear) => `${MONTHS[month - 1]} de ${year}`;

export function jobDates({ start, end, current }: Pick<Job, 'start' | 'end' | 'current'>): string {
  if (!start) return !current && end ? capital(monthYear(end)) : '';
  if (current) return `${capital(monthYear(start))} a la fecha`;
  if (!end) return capital(monthYear(start));
  if (start.year === end.year && start.month === end.month) return capital(monthYear(start));
  if (start.year === end.year) return `${capital(MONTHS[start.month - 1])} a ${monthYear(end)}`;
  return `${capital(monthYear(start))} a ${monthYear(end)}`;
}

export function studyDates({ startYear, endYear, current }: Study): string {
  if (current) return startYear ? `${startYear} a la fecha` : 'En curso';
  if (startYear && endYear && startYear !== endYear) return `${startYear} a ${endYear}`;
  return String(endYear ?? startYear ?? '');
}

/** Separa las tareas en líneas y quita las viñetas que la persona haya escrito a mano. */
export const taskLines = (tasks: string) =>
  tasks.split('\n').map((l) => l.replace(/^\s*[-*•·–]+\s*/, '').trim()).filter(Boolean);

const months = (d: MonthYear | null) => (d ? d.year * 12 + d.month : 0);

/** Lo actual primero y después lo más reciente: así nadie tiene que ordenar a mano. */
export const sortJobs = (jobs: Job[]) =>
  [...jobs].sort((a, b) =>
    Number(b.current) - Number(a.current) ||
    months(b.end ?? b.start) - months(a.end ?? a.start) || months(b.start) - months(a.start));

export const sortStudies = (studies: Study[]) =>
  [...studies].sort((a, b) =>
    Number(b.current) - Number(a.current) ||
    (b.endYear ?? b.startYear ?? 0) - (a.endYear ?? a.startYear ?? 0));

export const isBefore = (a: MonthYear, b: MonthYear) => months(a) < months(b);

export const isEmail = (t: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t.trim());

/** Nombre del archivo sin caracteres que Windows rechaza. */
export function pdfName(fullName: string): string {
  const clean = fullName.replace(/[\\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim();
  return clean ? `CV ${clean}.pdf` : 'Mi CV.pdf';
}
