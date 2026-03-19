import type { Resume, ThemeConfig, ThemeKey } from '@/types/resume';

export const DEFAULT_RESUME: Resume = {
  personalInfo: {
    name:     'Tu Nombre Completo',
    title:    'Desarrollador Full Stack',
    email:    'tu@email.com',
    phone:    '+1 (555) 000-0000',
    location: 'Ciudad, País',
    website:  'https://tuportafolio.dev',
    linkedin: 'https://linkedin.com/in/tuperfil',
    github:   'https://github.com/tuusuario',
    summary:  'Desarrollador con experiencia en construir aplicaciones web escalables. Apasionado por el rendimiento y la experiencia de usuario.',
  },
  experience: [
    {
      id:          'exp-1',
      company:     'Empresa Ejemplo',
      role:        'Desarrollador Senior',
      location:    'Remoto',
      startDate:   '2022-01',
      endDate:     null,
      current:     true,
      description: '',
      highlights:  [
        'Lideré la migración de la arquitectura monolítica a microservicios, reduciendo el tiempo de deploy en un 60%.',
        'Implementé un pipeline de CI/CD con GitHub Actions que automatizó el 100% de los tests y despliegues.',
      ],
    },
  ],
  education: [
    {
      id:          'edu-1',
      institution: 'Universidad Ejemplo',
      degree:      'Licenciatura',
      field:       'Ingeniería en Sistemas',
      location:    'Ciudad, País',
      startDate:   '2016-09',
      endDate:     '2020-06',
      current:     false,
    },
  ],
  skills: [
    { id: 'sk-1', name: 'TypeScript',  level: 'experto',    category: 'Lenguajes' },
    { id: 'sk-2', name: 'React',       level: 'experto',    category: 'Frameworks' },
    { id: 'sk-3', name: 'Node.js',     level: 'avanzado',   category: 'Frameworks' },
    { id: 'sk-4', name: 'PostgreSQL',  level: 'avanzado',   category: 'Bases de datos' },
    { id: 'sk-5', name: 'Docker',      level: 'intermedio', category: 'DevOps' },
  ],
  projects:       [],
  certifications: [],
  languages: [
    { id: 'lang-1', language: 'Español', level: 'Nativo' },
    { id: 'lang-2', language: 'Inglés',  level: 'Avanzado (C1)' },
  ],
};

export const THEME_CONFIGS: Record<ThemeKey, ThemeConfig> = {
  modern: {
    key:         'modern',
    label:       'Moderno',
    description: 'Diseño limpio con acento de color y tipografía sans-serif.',
    fontHeading: 'Inter',
    fontBody:    'Inter',
    accentColor: '#6366f1',
    isAts:       false,
  },
  classic: {
    key:         'classic',
    label:       'Clásico',
    description: 'Tipografía serif, líneas estructuradas. Ideal para roles corporativos.',
    fontHeading: 'Georgia',
    fontBody:    'Georgia',
    accentColor: '#1e293b',
    isAts:       false,
  },
  minimal: {
    key:         'minimal',
    label:       'Minimal',
    description: 'Sin colores, máxima legibilidad. Perfecto para roles técnicos.',
    fontHeading: 'system-ui',
    fontBody:    'system-ui',
    accentColor: '#000000',
    isAts:       false,
  },
  ats: {
    key:         'ats',
    label:       'ATS Safe',
    description: 'Una columna, sin íconos, sin colores. Garantiza lectura por robots de reclutamiento.',
    fontHeading: 'Arial',
    fontBody:    'Arial',
    accentColor: '#000000',
    isAts:       true,
  },
};
