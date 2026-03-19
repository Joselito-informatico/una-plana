export interface PersonalInfo {
  name:        string;
  title:       string;
  email:       string;
  phone:       string;
  location:    string;
  website?:    string;
  linkedin?:   string;
  github?:     string;
  summary:     string;
}

export interface Experience {
  id:          string;
  company:     string;
  role:        string;
  location:    string;
  startDate:   string;
  endDate:     string | null;
  current:     boolean;
  description: string;
  highlights:  string[];
}

export interface Education {
  id:          string;
  institution: string;
  degree:      string;
  field:       string;
  location:    string;
  startDate:   string;
  endDate:     string | null;
  current:     boolean;
  gpa?:        string;
  honors?:     string;
}

export interface Skill {
  id:       string;
  name:     string;
  level?:   'básico' | 'intermedio' | 'avanzado' | 'experto';
  category: string;
}

export interface Project {
  id:           string;
  name:         string;
  description:  string;
  url?:         string;
  highlights:   string[];
  technologies: string[];
}

export interface Certification {
  id:            string;
  name:          string;
  issuer:        string;
  date:          string;
  expiryDate?:   string | null;
  url?:          string;
  credentialId?: string;
}

export interface Resume {
  personalInfo:   PersonalInfo;
  experience:     Experience[];
  education:      Education[];
  skills:         Skill[];
  projects:       Project[];
  certifications: Certification[];
  languages:      { id: string; language: string; level: string }[];
}

export type ThemeKey   = 'modern' | 'classic' | 'minimal' | 'ats';
export type PanelKey   = 'json' | 'form' | 'split';
export type PageFormat = 'A4' | 'Letter';

export interface ThemeConfig {
  key:         ThemeKey;
  label:       string;
  description: string;
  fontHeading: string;
  fontBody:    string;
  accentColor: string;
  isAts:       boolean;
}
