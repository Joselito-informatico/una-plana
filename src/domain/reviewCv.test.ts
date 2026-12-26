import { describe, expect, it } from 'vitest';
import { emptyCv, newJob, type Cv } from './cv';
import { EXAMPLE_CV } from './example';
import { reviewCv } from './reviewCv';

const ids = (cv: Cv) => reviewCv(cv).map((n) => n.id);

describe('reviewCv', () => {
  it('no tiene nada que decir del ejemplo', () => expect(reviewCv(EXAMPLE_CV)).toEqual([]));

  it('pide lo básico cuando está vacío, y lo que falta va primero', () => {
    const notices = reviewCv(emptyCv());
    expect(notices.map((n) => n.id)).toEqual(expect.arrayContaining(['nombre', 'contacto', 'sin-trabajos', 'sin-estudios']));
    const kinds = notices.map((n) => n.kind);
    expect(kinds.lastIndexOf('falta')).toBeLessThan(kinds.indexOf('mejora'));
  });

  it('no pide experiencia a quien marcó que no tiene', () => {
    expect(ids({ ...emptyCv(), noExperience: true })).not.toContain('sin-trabajos');
  });

  it('detecta fechas al revés', () => {
    const job = { ...newJob(), id: 'x', role: 'Cajera', start: { month: 5, year: 2022 }, end: { month: 4, year: 2022 } };
    expect(ids({ ...EXAMPLE_CV, jobs: [job] })).toContain('fechas-x');
  });

  it('sugiere números solo si no hay ninguno', () => {
    const jobs = EXAMPLE_CV.jobs.map((j) => ({ ...j, tasks: 'Atendía público' }));
    expect(ids({ ...EXAMPLE_CV, jobs })).toContain('numeros');
  });

  it('señala frases vacías, pero no palabras que solo las contienen', () => {
    expect(ids({ ...EXAMPLE_CV, summary: 'Soy una persona proactiva.' })).toContain('frase');
    expect(ids({ ...EXAMPLE_CV, summary: 'Estudié termodinámica aplicada.' })).not.toContain('frase');
  });

  it('avisa si hay un RUT escrito', () => {
    expect(ids({ ...EXAMPLE_CV, summary: 'RUT 12.345.678-5' })).toContain('rut');
  });
});
