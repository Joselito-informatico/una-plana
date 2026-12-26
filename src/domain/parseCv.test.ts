import { describe, expect, it } from 'vitest';
import { emptyCv } from './cv';
import { EXAMPLE_CV } from './example';
import { fromBackup, parseCv, toBackup } from './parseCv';

describe('parseCv', () => {
  it.each([undefined, null, 'texto', 7, [], {}, { personal: null, jobs: 'x', skills: 3, style: [] }])(
    'convierte %j en un currículum vacío y válido', (input) => {
      expect(parseCv(input)).toEqual(emptyCv());
    });

  it('conserva lo que viene bien y descarta lo que no', () => {
    const cv = parseCv({
      personal: { fullName: 'Ana', email: 5 },
      jobs: [null, { role: 'Cajera', start: { month: 13, year: 2020 }, end: { month: 2, year: 2021 } }],
      skills: ['Excel', ' Excel ', '', 4],
      style: { design: 'inventado', accent: 'red;}', paper: 'a4' },
    });
    expect(cv.personal).toMatchObject({ fullName: 'Ana', email: '' });
    expect(cv.jobs).toHaveLength(1);
    expect(cv.jobs[0]).toMatchObject({ role: 'Cajera', company: '', start: null, end: { month: 2, year: 2021 } });
    expect(cv.skills).toEqual(['Excel']);
    expect(cv.style).toEqual({ ...emptyCv().style, paper: 'a4' });
  });

  it('cambia los identificadores repetidos', () => {
    const { jobs } = parseCv({ jobs: [{ id: 'a' }, { id: 'a' }] });
    expect(jobs[0].id).not.toBe(jobs[1].id);
  });

  it('solo acepta fotos que sean imágenes incrustadas', () => {
    const photo = (value: string) => parseCv({ personal: { photo: value } }).personal.photo;
    expect(photo('https://ejemplo.cl/rastreo.png')).toBe('');
    expect(photo('data:image/svg+xml;base64,AAAA')).toBe('');
    expect(photo('data:image/jpeg;base64,AAAA')).toBe('data:image/jpeg;base64,AAAA');
  });
});

describe('copia de seguridad', () => {
  it('se puede volver a abrir sin perder nada', () => {
    expect(fromBackup(toBackup(EXAMPLE_CV))).toEqual(EXAMPLE_CV);
  });
  it.each(['', 'no es json', '{}', '[]', '{"basics":{"name":"Ana"}}', '{"kind":"una-plana"}'])(
    'rechaza %j', (content) => expect(fromBackup(content)).toBeNull());
});
