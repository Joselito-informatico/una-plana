export type MonthYear = { month: number; year: number };

export type Job = {
  id: string;
  role: string;
  company: string;
  start: MonthYear | null;
  end: MonthYear | null;
  current: boolean;
  /** Una tarea por línea. */
  tasks: string;
};

export type Study = {
  id: string;
  title: string;
  place: string;
  startYear: number | null;
  endYear: number | null;
  current: boolean;
};

export type Course = { id: string; name: string; place: string; year: number | null };

export const LANGUAGE_LEVELS = ['Básico', 'Intermedio', 'Avanzado', 'Nativo'] as const;
export type LanguageLevel = (typeof LANGUAGE_LEVELS)[number];
export type Language = { id: string; name: string; level: LanguageLevel };

export const DESIGN_IDS = ['simple', 'clasico', 'color'] as const;
export type DesignId = (typeof DESIGN_IDS)[number];
export const PAPER_SIZES = ['carta', 'a4'] as const;
export type PaperSize = (typeof PAPER_SIZES)[number];

/** Todos superan 4,5:1 sobre blanco, porque también se usan como color de texto. */
export const ACCENTS = [
  { value: '#2A2F8F', name: 'Azul tinta' },
  { value: '#1D2033', name: 'Negro' },
  { value: '#1E6B4A', name: 'Verde' },
  { value: '#8E2A3E', name: 'Burdeo' },
  { value: '#14616B', name: 'Petróleo' },
] as const;

export type Cv = {
  personal: {
    fullName: string;
    headline: string;
    email: string;
    phone: string;
    city: string;
    link: string;
    /** Imagen reducida, como data URL. Vacío si no hay foto. */
    photo: string;
  };
  noExperience: boolean;
  jobs: Job[];
  studies: Study[];
  courses: Course[];
  skills: string[];
  languages: Language[];
  summary: string;
  style: { design: DesignId; accent: string; paper: PaperSize };
};

export const newId = () => crypto.randomUUID();

export const emptyCv = (): Cv => ({
  personal: { fullName: '', headline: '', email: '', phone: '', city: '', link: '', photo: '' },
  noExperience: false,
  jobs: [],
  studies: [],
  courses: [],
  skills: [],
  languages: [],
  summary: '',
  style: { design: 'simple', accent: ACCENTS[0].value, paper: 'carta' },
});

export const newJob = (): Job => ({
  id: newId(), role: '', company: '', start: null, end: null, current: false, tasks: '',
});
export const newStudy = (): Study => ({
  id: newId(), title: '', place: '', startYear: null, endYear: null, current: false,
});
export const newCourse = (): Course => ({ id: newId(), name: '', place: '', year: null });
export const newLanguage = (): Language => ({ id: newId(), name: '', level: 'Intermedio' });

/** Indica si la persona ya escribió algo que valga la pena conservar. */
export function hasContent(cv: Cv): boolean {
  const { photo, ...texts } = cv.personal;
  return Boolean(
    photo || cv.summary.trim() || cv.skills.length || cv.jobs.length || cv.studies.length ||
      cv.courses.length || cv.languages.length || Object.values(texts).some((t) => t.trim()),
  );
}
