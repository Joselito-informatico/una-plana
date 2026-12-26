import { parseCv } from './parseCv';

/** Persona ficticia. Sirve para mostrar cómo queda la hoja, nunca se mezcla con los datos reales. */
export const EXAMPLE_CV = parseCv({
  personal: {
    fullName: 'Camila Rojas Fuentes', headline: 'Asistente administrativa',
    email: 'camila.rojas@ejemplo.cl', phone: '+56 9 5555 0134', city: 'Arica',
  },
  summary: 'Trabajo hace seis años en atención de público y administración. Me tocó pasar el registro de solicitudes de un consultorio de papel a Excel, y me gusta dejar los procesos claros para quien viene después.',
  jobs: [
    { id: 'j1', role: 'Asistente administrativa', company: 'Consultorio Los Olivos', start: { month: 3, year: 2022 }, current: true,
      tasks: 'Atiendo cerca de 40 personas al día, en ventanilla y por teléfono\nLlevo la agenda de 6 profesionales\nPasé a Excel el registro de solicitudes, que antes era en papel' },
    { id: 'j2', role: 'Cajera', company: 'Supermercado El Faro', start: { month: 1, year: 2019 }, end: { month: 2, year: 2022 },
      tasks: 'Manejo de caja y cuadratura al cierre del turno\nCapacité a 5 cajeras nuevas' },
  ],
  studies: [
    { id: 's1', title: 'Técnico en Administración de Empresas', place: 'Instituto Costa Norte', startYear: 2016, endYear: 2018 },
  ],
  skills: ['Excel', 'Atención de público', 'Manejo de caja', 'Agenda y archivo'],
  languages: [{ id: 'l1', name: 'Inglés', level: 'Básico' }],
  courses: [{ id: 'c1', name: 'Excel intermedio', place: 'Curso en línea', year: 2023 }],
});
