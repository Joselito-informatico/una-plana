import { useResumeStore } from '@store/useResumeStore';
import { PersonalInfoSection }   from './sections/PersonalInfoSection';
import { ExperienceSection }     from './sections/ExperienceSection';
import { EducationSection }      from './sections/EducationSection';
import { SkillsSection }         from './sections/SkillsSection';
import { ProjectsSection }       from './sections/ProjectsSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { Button } from '@components/ui/Button';
import { RefreshCw, Download, FileJson } from 'lucide-react';
import { useRef } from 'react';
import { useResume } from '@store/useResumeStore';

export function ResumeForm() {
  const resetToDefault = useResumeStore((s) => s.resetToDefault);
  const setResume      = useResumeStore((s) => s.setResume);
  const resume         = useResume();
  const jsonInputRef   = useRef<HTMLInputElement>(null);

  const handleExportJson = () => {
    const dataStr = JSON.stringify(resume, null, 2);
    const link    = document.createElement('a');
    link.href     = URL.createObjectURL(new Blob([dataStr], { type: 'application/json' }));
    link.download = 'resumai-cv.json';
    link.click();
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        setResume(parsed);
      } catch {
        alert('Error: JSON inválido.');
      }
    };
    reader.readAsText(file);
    if (jsonInputRef.current) jsonInputRef.current.value = '';
  };

  const handleReset = () => {
    if (confirm('¿Borrar todo y volver al CV de ejemplo?')) resetToDefault();
  };

  return (
    <div className="flex flex-col h-full">
      {/* Contenido scrolleable */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
        <PersonalInfoSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
      </div>

      {/* Footer fijo */}
      <div className="border-t border-gray-800 bg-gray-900/95 backdrop-blur px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={handleExportJson} title="Exportar JSON">
            <Download size={13} />
            <span className="hidden sm:inline">Exportar</span>
          </Button>
          <Button variant="secondary" size="sm" onClick={() => jsonInputRef.current?.click()} title="Importar JSON">
            <FileJson size={13} />
            <span className="hidden sm:inline">Importar</span>
          </Button>
          <input ref={jsonInputRef} type="file" accept=".json" onChange={handleImportJson} className="hidden" />
        </div>
        <Button variant="danger" size="sm" onClick={handleReset}>
          <RefreshCw size={13} /> Reset
        </Button>
      </div>
    </div>
  );
}
