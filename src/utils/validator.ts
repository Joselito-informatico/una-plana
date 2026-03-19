import type { Resume } from '@/types/resume';

export interface ValidationError {
  field:    string;
  message:  string;
  severity: 'error' | 'warning';
}

export const validateResumeData = (data: unknown): { isValid: boolean; errors: ValidationError[] } => {
  const errors: ValidationError[] = [];

  if (!data || typeof data !== 'object') {
    return { isValid: false, errors: [{ field: 'root', message: 'El JSON está vacío o no es un objeto.', severity: 'error' }] };
  }

  const d = data as Record<string, unknown>;

  if (!d.personalInfo || typeof d.personalInfo !== 'object') {
    errors.push({ field: 'personalInfo', message: 'Falta la sección "personalInfo".', severity: 'error' });
  } else {
    const p = d.personalInfo as Record<string, unknown>;
    if (!p.name)  errors.push({ field: 'personalInfo.name',  message: 'El nombre es obligatorio.',  severity: 'error' });
    if (!p.email) errors.push({ field: 'personalInfo.email', message: 'El email es obligatorio.',   severity: 'warning' });
  }

  if (!Array.isArray(d.experience))     errors.push({ field: 'experience',     message: 'Falta el array "experience".',     severity: 'error' });
  if (!Array.isArray(d.education))      errors.push({ field: 'education',      message: 'Falta el array "education".',      severity: 'error' });
  if (!Array.isArray(d.skills))         errors.push({ field: 'skills',         message: 'Falta el array "skills".',         severity: 'warning' });
  if (!Array.isArray(d.projects))       errors.push({ field: 'projects',       message: 'Falta el array "projects".',       severity: 'warning' });
  if (!Array.isArray(d.certifications)) errors.push({ field: 'certifications', message: 'Falta el array "certifications".', severity: 'warning' });
  if (!Array.isArray(d.languages))      errors.push({ field: 'languages',      message: 'Falta el array "languages".',      severity: 'warning' });

  return {
    isValid: !errors.some((e) => e.severity === 'error'),
    errors,
  };
};

export const sanitizeData = (data: unknown): Resume => {
  const d = (data ?? {}) as Record<string, unknown>;
  return {
    personalInfo: {
      name: '', title: '', email: '', phone: '', location: '', summary: '',
      ...(typeof d.personalInfo === 'object' ? d.personalInfo as object : {}),
    },
    experience:     Array.isArray(d.experience)     ? d.experience     : [],
    education:      Array.isArray(d.education)      ? d.education      : [],
    skills:         Array.isArray(d.skills)         ? d.skills         : [],
    projects:       Array.isArray(d.projects)       ? d.projects       : [],
    certifications: Array.isArray(d.certifications) ? d.certifications : [],
    languages:      Array.isArray(d.languages)      ? d.languages      : [],
  } as Resume;
};
