export const STEPS = [
  { id: 'datos', label: 'Tus datos' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'estudios', label: 'Estudios' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'presentacion', label: 'Presentación' },
  { id: 'revision', label: 'Revisión' },
  { id: 'descarga', label: 'Descarga' },
] as const;

export type StepId = (typeof STEPS)[number]['id'];

export const stepIndex = (id: StepId) => STEPS.findIndex((s) => s.id === id);
export const isStep = (v: string): v is StepId => STEPS.some((s) => s.id === v);
