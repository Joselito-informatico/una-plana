import { useResume, useResumeStore } from '@store/useResumeStore';
import { Input } from '@components/ui/Input';
import { Button } from '@components/ui/Button';
import { CollapsibleSection } from '@components/ui/CollapsibleSection';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';

export function EducationSection() {
  const education      = useResume().education;
  const addEducation   = useResumeStore((s) => s.addEducation);
  const updateEducation = useResumeStore((s) => s.updateEducation);
  const removeEducation = useResumeStore((s) => s.removeEducation);

  return (
    <CollapsibleSection title="Educación" icon={<GraduationCap size={16} className="text-green-400" />}>
      <div className="space-y-4">
        {education.map((edu) => (
          <div key={edu.id} className="pl-3 border-l-2 border-gray-700 hover:border-green-500 transition-colors space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-gray-400">
                {edu.institution || 'Nueva educación'}
              </span>
              <Button variant="ghost" size="sm" onClick={() => removeEducation(edu.id)}>
                <Trash2 size={12} className="text-red-500" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Input label="Institución" value={edu.institution} onChange={(e) => updateEducation(edu.id, { institution: e.target.value })} placeholder="Universidad Ejemplo" className="col-span-2" />
              <Input label="Título"      value={edu.degree}      onChange={(e) => updateEducation(edu.id, { degree:      e.target.value })} placeholder="Licenciatura" />
              <Input label="Campo"       value={edu.field}       onChange={(e) => updateEducation(edu.id, { field:       e.target.value })} placeholder="Ingeniería en Sistemas" />
              <Input label="Ciudad"      value={edu.location}    onChange={(e) => updateEducation(edu.id, { location:    e.target.value })} placeholder="Ciudad, País" />
              <div className="space-y-1">
                <label className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Estado</label>
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id={`edu-current-${edu.id}`}
                    checked={edu.current}
                    onChange={(e) => updateEducation(edu.id, { current: e.target.checked, endDate: e.target.checked ? null : '' })}
                    className="accent-blue-500"
                  />
                  <label htmlFor={`edu-current-${edu.id}`} className="text-xs text-gray-300">En curso</label>
                </div>
              </div>
              <Input label="Inicio" value={edu.startDate}     onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })} placeholder="2016-09" />
              {!edu.current && (
                <Input label="Fin"  value={edu.endDate ?? ''} onChange={(e) => updateEducation(edu.id, { endDate:   e.target.value })} placeholder="2020-06" />
              )}
            </div>
          </div>
        ))}

        <Button variant="secondary" size="sm" onClick={() => addEducation()} className="w-full justify-center border-dashed">
          <Plus size={14} /> Añadir educación
        </Button>
      </div>
    </CollapsibleSection>
  );
}
