import { useResume, useResumeStore } from '@store/useResumeStore';
import type { Resume } from '@/types/resume';
import { THEME_CONFIGS } from '@constants/defaults';
import { MarkdownRenderer } from '../../utils/markdown';
import { Mail, Phone, MapPin, Globe, Github, Linkedin, ExternalLink } from 'lucide-react';

export const ResumeRenderer = () => {
  const resume      = useResume();
  const activeTheme = useResumeStore((s) => s.activeTheme);
  const pageFormat  = useResumeStore((s) => s.pageFormat);
  const config      = THEME_CONFIGS[activeTheme];

  if (activeTheme === 'ats') return <ATSLayout resume={resume} />;
  if (activeTheme === 'classic') return <ClassicLayout resume={resume} accentColor={config.accentColor} />;
  return <ModernLayout resume={resume} accentColor={config.accentColor} pageFormat={pageFormat} />;
};

const ModernLayout = ({ resume, accentColor }: { resume: Resume; accentColor: string; pageFormat: string }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages } = resume;

  const skillsByCategory = skills.reduce<Record<string, typeof skills>>((acc, sk) => {
    if (!acc[sk.category]) acc[sk.category] = [];
    acc[sk.category].push(sk);
    return acc;
  }, {});

  return (
    <div className="flex flex-col h-full text-gray-900 text-xs font-sans">
      {/* Header */}
      <header className="border-b-2 pb-4 mb-5" style={{ borderColor: accentColor }}>
        <h1 className="text-2xl font-extrabold uppercase leading-none tracking-tight" style={{ color: accentColor }}>
          {personalInfo.name}
        </h1>
        <p className="text-gray-600 font-medium mt-1 tracking-wide">{personalInfo.title}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">
          {personalInfo.email    && <span className="flex items-center gap-1"><Mail size={10} />{personalInfo.email}</span>}
          {personalInfo.phone    && <span className="flex items-center gap-1"><Phone size={10} />{personalInfo.phone}</span>}
          {personalInfo.location && <span className="flex items-center gap-1"><MapPin size={10} />{personalInfo.location}</span>}
          {personalInfo.website  && <a href={personalInfo.website}  target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline" style={{ color: accentColor }}><Globe size={10} />Web</a>}
          {personalInfo.github   && <a href={personalInfo.github}   target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline" style={{ color: accentColor }}><Github size={10} />GitHub</a>}
          {personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline" style={{ color: accentColor }}><Linkedin size={10} />LinkedIn</a>}
        </div>
        {personalInfo.summary && (
          <MarkdownRenderer className="mt-3 text-gray-700 leading-relaxed text-justify">
            {personalInfo.summary}
          </MarkdownRenderer>
        )}
      </header>

      {/* Body */}
      <div className="grid grid-cols-12 gap-6 flex-1">
        {/* Main column */}
        <div className="col-span-8 space-y-5">
          {experience.length > 0 && (
            <section>
              <SectionTitle title="Experiencia" accentColor={accentColor} />
              <div className="space-y-3">
                {experience.map((exp) => (
                  <div key={exp.id} className="break-inside-avoid">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold text-gray-900">{exp.role}</h4>
                      <span className="text-xs text-gray-500 font-mono">
                        {exp.startDate} — {exp.current ? 'Presente' : exp.endDate}
                      </span>
                    </div>
                    <p className="font-medium text-xs mb-1" style={{ color: accentColor }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</p>
                    {exp.description && <MarkdownRenderer className="text-gray-700 leading-relaxed">{exp.description}</MarkdownRenderer>}
                    {exp.highlights.length > 0 && (
                      <ul className="mt-1 space-y-0.5 list-disc list-inside text-gray-700">
                        {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section>
              <SectionTitle title="Proyectos" accentColor={accentColor} />
              <div className="space-y-3">
                {projects.map((p) => (
                  <div key={p.id} className="break-inside-avoid">
                    <div className="flex items-baseline gap-2">
                      <h4 className="font-bold text-gray-900">{p.name}</h4>
                      {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-600"><ExternalLink size={12} /></a>}
                    </div>
                    {p.description && <MarkdownRenderer className="text-gray-700 leading-relaxed">{p.description}</MarkdownRenderer>}
                    {p.technologies.length > 0 && (
                      <div className="flex gap-1 flex-wrap mt-1">
                        {p.technologies.map((t) => (
                          <span key={t} className="bg-gray-100 border border-gray-200 text-gray-600 px-1.5 py-0.5 rounded text-[10px] font-medium uppercase">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className="col-span-4 border-l border-gray-200 pl-4 space-y-5">
          {education.length > 0 && (
            <section>
              <SectionTitle title="Educación" accentColor={accentColor} />
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="break-inside-avoid">
                    <h4 className="font-bold text-gray-900">{edu.degree} en {edu.field}</h4>
                    <p className="font-medium text-xs" style={{ color: accentColor }}>{edu.institution}</p>
                    <p className="text-gray-500">{edu.startDate} — {edu.current ? 'Presente' : edu.endDate}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {Object.keys(skillsByCategory).length > 0 && (
            <section>
              <SectionTitle title="Habilidades" accentColor={accentColor} />
              <div className="space-y-2">
                {Object.entries(skillsByCategory).map(([cat, items]) => (
                  <div key={cat}>
                    <p className="font-bold text-gray-700 text-xs mb-1">{cat}</p>
                    <div className="flex flex-wrap gap-1">
                      {items.map((sk) => (
                        <span key={sk.id} className="bg-gray-100 border border-gray-200 text-gray-600 px-1.5 py-0.5 rounded text-[10px]">{sk.name}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {certifications.length > 0 && (
            <section>
              <SectionTitle title="Certificaciones" accentColor={accentColor} />
              <div className="space-y-2">
                {certifications.map((c) => (
                  <div key={c.id} className="break-inside-avoid">
                    <h4 className="font-bold text-gray-900">{c.name}</h4>
                    <p className="text-gray-500">{c.issuer} · {c.date}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {languages.length > 0 && (
            <section>
              <SectionTitle title="Idiomas" accentColor={accentColor} />
              <div className="space-y-1">
                {languages.map((l) => (
                  <div key={l.id} className="flex justify-between">
                    <span className="font-bold text-gray-900">{l.language}</span>
                    <span className="text-gray-500">{l.level}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

const ClassicLayout = ({ resume, accentColor }: { resume: Resume; accentColor: string }) => {
  const { personalInfo, experience, education, skills, languages } = resume;
  return (
    <div className="flex flex-col h-full text-gray-900 text-xs font-serif">
      <header className="text-center border-b border-gray-300 pb-5 mb-5">
        <h1 className="text-2xl font-bold uppercase tracking-widest text-gray-900">{personalInfo.name}</h1>
        <p className="text-gray-600 italic mt-1">{personalInfo.title}</p>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2 text-xs text-gray-500 uppercase tracking-wider">
          {personalInfo.email    && <span>{personalInfo.email}</span>}
          {personalInfo.phone    && <span>· {personalInfo.phone}</span>}
          {personalInfo.location && <span>· {personalInfo.location}</span>}
        </div>
        {personalInfo.summary && (
          <MarkdownRenderer className="mt-3 text-gray-700 leading-relaxed max-w-3xl mx-auto italic">
            {`"${personalInfo.summary}"`}
          </MarkdownRenderer>
        )}
      </header>
      <div className="space-y-5">
        {experience.length > 0 && (
          <section>
            <h3 className="text-center font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 text-sm text-gray-800 break-after-avoid">Experiencia</h3>
            {experience.map((exp) => (
              <div key={exp.id} className="grid grid-cols-12 gap-4 mb-3 break-inside-avoid">
                <div className="col-span-2 text-right text-gray-500 text-xs pt-0.5">{exp.startDate} — {exp.current ? 'Presente' : exp.endDate}</div>
                <div className="col-span-10">
                  <h4 className="font-bold text-gray-900">{exp.role}</h4>
                  <p className="text-gray-700 italic mb-1">{exp.company}</p>
                  {exp.description && <MarkdownRenderer className="text-gray-600 leading-relaxed text-justify">{exp.description}</MarkdownRenderer>}
                </div>
              </div>
            ))}
          </section>
        )}
        {education.length > 0 && (
          <section>
            <h3 className="text-center font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 text-sm text-gray-800 break-after-avoid">Educación</h3>
            {education.map((edu) => (
              <div key={edu.id} className="grid grid-cols-12 gap-4 mb-3 break-inside-avoid">
                <div className="col-span-2 text-right text-gray-500 text-xs pt-0.5">{edu.startDate} — {edu.current ? 'Presente' : edu.endDate}</div>
                <div className="col-span-10">
                  <h4 className="font-bold text-gray-900">{edu.degree} en {edu.field}</h4>
                  <p className="text-gray-700 italic">{edu.institution}</p>
                </div>
              </div>
            ))}
          </section>
        )}
        {skills.length > 0 && (
          <section>
            <h3 className="text-center font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 text-sm text-gray-800 break-after-avoid">Habilidades</h3>
            <p className="text-center text-gray-700">{skills.map((s) => s.name).join(' · ')}</p>
          </section>
        )}
        {languages.length > 0 && (
          <section>
            <h3 className="text-center font-bold uppercase tracking-widest border-b border-gray-300 mb-3 pb-1 text-sm text-gray-800 break-after-avoid">Idiomas</h3>
            <div className="flex flex-wrap justify-center gap-6">
              {languages.map((l) => (
                <div key={l.id} className="text-center">
                  <span className="font-bold">{l.language}</span>
                  <span className="text-gray-500 italic"> ({l.level})</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

const ATSLayout = ({ resume }: { resume: Resume }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages } = resume;
  return (
    <div className="font-sans text-left text-black p-0 h-full w-full bg-white text-xs">
      <div className="mb-5 border-b-2 border-black pb-3">
        <h1 className="text-2xl font-bold uppercase mb-1 tracking-wide">{personalInfo.name}</h1>
        <p className="text-base mb-1">{personalInfo.title}</p>
        <div className="text-sm flex flex-wrap gap-x-3 gap-y-1 text-gray-800">
          {personalInfo.email    && <span>{personalInfo.email}</span>}
          {personalInfo.phone    && <span>· {personalInfo.phone}</span>}
          {personalInfo.location && <span>· {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>· {personalInfo.linkedin}</span>}
          {personalInfo.github   && <span>· {personalInfo.github}</span>}
        </div>
      </div>
      {personalInfo.summary && (
        <div className="mb-5 break-inside-avoid">
          <h3 className="font-bold uppercase text-sm mb-1 border-b border-gray-400 break-after-avoid">Perfil Profesional</h3>
          <p className="text-sm leading-relaxed">{personalInfo.summary}</p>
        </div>
      )}
      {experience.length > 0 && (
        <div className="mb-5">
          <h3 className="font-bold uppercase text-sm mb-2 border-b border-gray-400 break-after-avoid">Experiencia</h3>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-3 break-inside-avoid">
              <div className="flex justify-between items-baseline mb-0.5">
                <h4 className="font-bold text-sm">{exp.role} — {exp.company}</h4>
                <span className="font-mono text-xs text-gray-600">{exp.startDate} — {exp.current ? 'Presente' : exp.endDate}</span>
              </div>
              {exp.description && <p className="text-sm whitespace-pre-line">{exp.description}</p>}
              {exp.highlights.map((h, i) => <p key={i} className="text-sm">• {h}</p>)}
            </div>
          ))}
        </div>
      )}
      {education.length > 0 && (
        <div className="mb-5">
          <h3 className="font-bold uppercase text-sm mb-2 border-b border-gray-400 break-after-avoid">Educación</h3>
          {education.map((edu) => (
            <div key={edu.id} className="mb-2 break-inside-avoid">
              <div className="flex justify-between items-baseline">
                <h4 className="font-bold text-sm">{edu.degree} en {edu.field}</h4>
                <span className="font-mono text-xs text-gray-600">{edu.startDate} — {edu.current ? 'Presente' : edu.endDate}</span>
              </div>
              <p className="text-sm italic">{edu.institution}</p>
            </div>
          ))}
        </div>
      )}
      {skills.length > 0 && (
        <div className="mb-5">
          <h3 className="font-bold uppercase text-sm mb-2 border-b border-gray-400 break-after-avoid">Habilidades</h3>
          <p className="text-sm">Skills: {skills.map((s) => s.name).join(', ')}</p>
        </div>
      )}
      {projects.length > 0 && (
        <div className="mb-5">
          <h3 className="font-bold uppercase text-sm mb-2 border-b border-gray-400 break-after-avoid">Proyectos</h3>
          {projects.map((p) => (
            <div key={p.id} className="mb-2 break-inside-avoid">
              <h4 className="font-bold text-sm">{p.name}{p.url ? ` [${p.url}]` : ''}</h4>
              {p.description && <p className="text-sm">{p.description}</p>}
            </div>
          ))}
        </div>
      )}
      {certifications.length > 0 && (
        <div className="mb-5">
          <h3 className="font-bold uppercase text-sm mb-2 border-b border-gray-400 break-after-avoid">Certificaciones</h3>
          {certifications.map((c) => (
            <div key={c.id} className="mb-1 break-inside-avoid">
              <span className="font-bold text-sm">{c.name}</span>
              <span className="text-sm text-gray-600"> — {c.issuer}, {c.date}</span>
            </div>
          ))}
        </div>
      )}
      {languages.length > 0 && (
        <div className="mb-5">
          <h3 className="font-bold uppercase text-sm mb-2 border-b border-gray-400 break-after-avoid">Idiomas</h3>
          <p className="text-sm">{languages.map((l) => `${l.language} (${l.level})`).join(' · ')}</p>
        </div>
      )}
    </div>
  );
};

const SectionTitle = ({ title, accentColor }: { title: string; accentColor: string }) => (
  <h3
    className="font-bold uppercase tracking-widest border-b-2 mb-2 text-xs pb-1 break-after-avoid"
    style={{ color: accentColor, borderColor: accentColor }}
  >
    {title}
  </h3>
);
