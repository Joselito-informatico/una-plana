import { describe, expect, it } from 'vitest';
import { newJob } from './cv';
import { isEmail, jobDates, pdfName, sortJobs, taskLines } from './format';

const at = (month: number, year: number) => ({ month, year });

describe('fechas de un trabajo', () => {
  it.each([
    [{ start: at(3, 2022), end: null, current: true }, 'Marzo de 2022 a la fecha'],
    [{ start: at(1, 2019), end: at(2, 2022), current: false }, 'Enero de 2019 a febrero de 2022'],
    [{ start: at(1, 2019), end: at(4, 2019), current: false }, 'Enero a abril de 2019'],
    [{ start: at(1, 2019), end: at(1, 2019), current: false }, 'Enero de 2019'],
    [{ start: null, end: null, current: true }, ''],
  ])('%j', (dates, expected) => expect(jobDates(dates)).toBe(expected));
});

it('ordena los trabajos: el actual primero y luego el más reciente', () => {
  const job = (role: string, patch: object) => ({ ...newJob(), role, ...patch });
  const sorted = sortJobs([
    job('viejo', { start: at(1, 2010), end: at(1, 2012) }),
    job('actual', { start: at(1, 2015), current: true }),
    job('reciente', { start: at(1, 2016), end: at(1, 2024) }),
  ]);
  expect(sorted.map((j) => j.role)).toEqual(['actual', 'reciente', 'viejo']);
});

it('quita viñetas escritas a mano sin comerse el texto', () => {
  expect(taskLines('- Atender\n\n• Vender\n 3 turnos')).toEqual(['Atender', 'Vender', '3 turnos']);
});

it('arma un nombre de archivo válido en Windows', () => {
  expect(pdfName('Ana/ Pérez: "Ñu"')).toBe('CV Ana Pérez Ñu.pdf');
  expect(pdfName('  ')).toBe('Mi CV.pdf');
});

it('reconoce correos incompletos', () => {
  expect(isEmail('ana@correo.cl')).toBe(true);
  expect(isEmail('ana@correo')).toBe(false);
});
