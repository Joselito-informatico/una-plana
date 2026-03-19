import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';
import type { Resume, ThemeKey, PanelKey, PageFormat } from '@/types/resume';
import type { Experience, Education, Skill, Project, Certification } from '@/types/resume';
import { DEFAULT_RESUME } from '@/constants/defaults';
import { generateId } from '@/lib/utils';

interface ResumeState {
  resume:      Resume;
  activeTheme: ThemeKey;
  activePanel: PanelKey;
  pageFormat:  PageFormat;
  isDirty:     boolean;
}

interface ResumeActions {
  setResume:           (resume: Resume)                           => void;
  resetToDefault:      ()                                         => void;
  updatePersonalInfo:  (data: Partial<Resume['personalInfo']>)    => void;
  addExperience:       (exp?: Partial<Experience>)                => void;
  updateExperience:    (id: string, data: Partial<Experience>)    => void;
  removeExperience:    (id: string)                               => void;
  reorderExperience:   (ids: string[])                            => void;
  addEducation:        (edu?: Partial<Education>)                 => void;
  updateEducation:     (id: string, data: Partial<Education>)     => void;
  removeEducation:     (id: string)                               => void;
  setSkills:           (skills: Skill[])                          => void;
  addSkill:            (skill?: Partial<Skill>)                   => void;
  removeSkill:         (id: string)                               => void;
  addProject:          (project?: Partial<Project>)               => void;
  updateProject:       (id: string, data: Partial<Project>)       => void;
  removeProject:       (id: string)                               => void;
  addCertification:    (cert?: Partial<Certification>)            => void;
  updateCertification: (id: string, data: Partial<Certification>) => void;
  removeCertification: (id: string)                               => void;
  setTheme:            (theme: ThemeKey)                          => void;
  setActivePanel:      (panel: PanelKey)                          => void;
  setPageFormat:       (format: PageFormat)                       => void;
}

type ResumeStore = ResumeState & ResumeActions;

const initialState: ResumeState = {
  resume:      DEFAULT_RESUME,
  activeTheme: 'modern',
  activePanel: 'split',
  pageFormat:  'A4',
  isDirty:     false,
};

export const useResumeStore = create<ResumeStore>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,

        setResume: (resume) =>
          set({ resume, isDirty: true }, false, 'setResume'),

        resetToDefault: () =>
          set({ resume: DEFAULT_RESUME, isDirty: false }, false, 'resetToDefault'),

        updatePersonalInfo: (data) =>
          set(
            (s) => ({
              resume:  { ...s.resume, personalInfo: { ...s.resume.personalInfo, ...data } },
              isDirty: true,
            }),
            false,
            'updatePersonalInfo'
          ),

        addExperience: (exp = {}) =>
          set(
            (s) => ({
              resume: {
                ...s.resume,
                experience: [
                  ...s.resume.experience,
                  {
                    id:          generateId(),
                    company:     '',
                    role:        '',
                    location:    '',
                    startDate:   '',
                    endDate:     null,
                    current:     false,
                    description: '',
                    highlights:  [],
                    ...exp,
                  },
                ],
              },
              isDirty: true,
            }),
            false,
            'addExperience'
          ),

        updateExperience: (id, data) =>
          set(
            (s) => ({
              resume: {
                ...s.resume,
                experience: s.resume.experience.map((e) =>
                  e.id === id ? { ...e, ...data } : e
                ),
              },
              isDirty: true,
            }),
            false,
            'updateExperience'
          ),

        removeExperience: (id) =>
          set(
            (s) => ({
              resume:  { ...s.resume, experience: s.resume.experience.filter((e) => e.id !== id) },
              isDirty: true,
            }),
            false,
            'removeExperience'
          ),

        reorderExperience: (ids) =>
          set(
            (s) => ({
              resume: {
                ...s.resume,
                experience: ids
                  .map((id) => s.resume.experience.find((e) => e.id === id))
                  .filter((e): e is Experience => e !== undefined),
              },
            }),
            false,
            'reorderExperience'
          ),

        addEducation: (edu = {}) =>
          set(
            (s) => ({
              resume: {
                ...s.resume,
                education: [
                  ...s.resume.education,
                  {
                    id:          generateId(),
                    institution: '',
                    degree:      '',
                    field:       '',
                    location:    '',
                    startDate:   '',
                    endDate:     null,
                    current:     false,
                    ...edu,
                  },
                ],
              },
              isDirty: true,
            }),
            false,
            'addEducation'
          ),

        updateEducation: (id, data) =>
          set(
            (s) => ({
              resume: {
                ...s.resume,
                education: s.resume.education.map((e) =>
                  e.id === id ? { ...e, ...data } : e
                ),
              },
              isDirty: true,
            }),
            false,
            'updateEducation'
          ),

        removeEducation: (id) =>
          set(
            (s) => ({
              resume:  { ...s.resume, education: s.resume.education.filter((e) => e.id !== id) },
              isDirty: true,
            }),
            false,
            'removeEducation'
          ),

        setSkills: (skills) =>
          set(
            (s) => ({ resume: { ...s.resume, skills }, isDirty: true }),
            false,
            'setSkills'
          ),

        addSkill: (skill = {}) =>
          set(
            (s) => ({
              resume: {
                ...s.resume,
                skills: [
                  ...s.resume.skills,
                  { id: generateId(), name: '', level: undefined, category: 'General', ...skill },
                ],
              },
              isDirty: true,
            }),
            false,
            'addSkill'
          ),

        removeSkill: (id) =>
          set(
            (s) => ({
              resume:  { ...s.resume, skills: s.resume.skills.filter((sk) => sk.id !== id) },
              isDirty: true,
            }),
            false,
            'removeSkill'
          ),

        addProject: (project = {}) =>
          set(
            (s) => ({
              resume: {
                ...s.resume,
                projects: [
                  ...s.resume.projects,
                  {
                    id:           generateId(),
                    name:         '',
                    description:  '',
                    highlights:   [],
                    technologies: [],
                    ...project,
                  },
                ],
              },
              isDirty: true,
            }),
            false,
            'addProject'
          ),

        updateProject: (id, data) =>
          set(
            (s) => ({
              resume: {
                ...s.resume,
                projects: s.resume.projects.map((p) =>
                  p.id === id ? { ...p, ...data } : p
                ),
              },
              isDirty: true,
            }),
            false,
            'updateProject'
          ),

        removeProject: (id) =>
          set(
            (s) => ({
              resume:  { ...s.resume, projects: s.resume.projects.filter((p) => p.id !== id) },
              isDirty: true,
            }),
            false,
            'removeProject'
          ),

        addCertification: (cert = {}) =>
          set(
            (s) => ({
              resume: {
                ...s.resume,
                certifications: [
                  ...s.resume.certifications,
                  { id: generateId(), name: '', issuer: '', date: '', ...cert },
                ],
              },
              isDirty: true,
            }),
            false,
            'addCertification'
          ),

        updateCertification: (id, data) =>
          set(
            (s) => ({
              resume: {
                ...s.resume,
                certifications: s.resume.certifications.map((c) =>
                  c.id === id ? { ...c, ...data } : c
                ),
              },
              isDirty: true,
            }),
            false,
            'updateCertification'
          ),

        removeCertification: (id) =>
          set(
            (s) => ({
              resume: {
                ...s.resume,
                certifications: s.resume.certifications.filter((c) => c.id !== id),
              },
              isDirty: true,
            }),
            false,
            'removeCertification'
          ),

        setTheme:       (activeTheme) => set({ activeTheme },  false, 'setTheme'),
        setActivePanel: (activePanel) => set({ activePanel },  false, 'setActivePanel'),
        setPageFormat:  (pageFormat)  => set({ pageFormat },   false, 'setPageFormat'),
      }),
      {
        name:    'resumai-store',
        version: 2,
      }
    ),
    { name: 'ResumAI Studio', enabled: import.meta.env.DEV }
  )
);

export const useResume        = () => useResumeStore((s) => s.resume);
export const useActiveTheme   = () => useResumeStore((s) => s.activeTheme);
export const useActivePanel   = () => useResumeStore((s) => s.activePanel);
export const usePageFormat    = () => useResumeStore((s) => s.pageFormat);
export const useResumeActions = () => useResumeStore((s) => ({
  setResume:           s.setResume,
  resetToDefault:      s.resetToDefault,
  updatePersonalInfo:  s.updatePersonalInfo,
  addExperience:       s.addExperience,
  updateExperience:    s.updateExperience,
  removeExperience:    s.removeExperience,
  reorderExperience:   s.reorderExperience,
  addEducation:        s.addEducation,
  updateEducation:     s.updateEducation,
  removeEducation:     s.removeEducation,
  setSkills:           s.setSkills,
  addSkill:            s.addSkill,
  removeSkill:         s.removeSkill,
  addProject:          s.addProject,
  updateProject:       s.updateProject,
  removeProject:       s.removeProject,
  addCertification:    s.addCertification,
  updateCertification: s.updateCertification,
  removeCertification: s.removeCertification,
  setTheme:            s.setTheme,
  setActivePanel:      s.setActivePanel,
  setPageFormat:       s.setPageFormat,
}));
