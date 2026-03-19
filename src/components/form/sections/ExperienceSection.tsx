import { useResume, useResumeStore } from '@store/useResumeStore';
import { Input } from '@components/ui/Input';
import { Textarea } from '@components/ui/Textarea';
import { Button } from '@components/ui/Button';
import { CollapsibleSection } from '@components/ui/CollapsibleSection';
import { Briefcase, Plus, Trash2 } from 'lucide-react';

export function ExperienceSection() {
  const experience       = useResume().experience;
  const addExperience    = useResumeStore((s) => s.addExperience);
  const updateExperience = useResumeStore((s) => s.updateExperience);
  const removeExperience = useResumeStore((s) => s.removeExperience);

  return (
    <CollapsibleSection title="Experiencia" icon={<Briefcase size={16} className="text-purple-400" />} defaultOpen>
      <div className="space-y-4">
        {experience.map((exp) => (
          <div key={exp.id} className="pl-3 border-l-2 border-gray-700 hover:border-blue-500 transition-colors space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-gray-400">
                {exp.company || 'Nueva experiencia'}
              </span>
              <Button variant="ghost" size="sm" onClick={() => removeExperience(exp.id)}>
                <Trash2 size={12} className="text-red-500" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Input label="Empresa"  value={exp.company}  onChange={(e) => updateExperience(exp.id, { company:  e.target.value })} placeholder="Empresa S.A." />
              <Input label="Rol"      value={exp.role}     onChange={(e) => updateExperience(exp.id, { role:     e.target.value })} placeholder="Desarrollador Senior" />
              <Input label="Ciudad"   value={exp.location} onChange={(e) => updateExperience(exp.id, { location: e.target.value })} placeholder="Remoto" />
              <div className="space-y-1">
                <label className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Estado</label>
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id={`current-${exp.id}`}
                    checked={exp.current}
                    onChange={(e) => updateExperience(exp.id, { current: e.target.checked, endDate: e.target.checked ? null : '' })}
                    className="accent-blue-500"
                  />
                  <label htmlFor={`current-${exp.id}`} className="text-xs text-gray-300">Trabajo actual</label>
                </div>
              </div>
              <Input label="Inicio"  value={exp.startDate}     onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })} placeholder="2022-01" />
              {!exp.current && (
                <Input label="Fin"   value={exp.endDate ?? ''} onChange={(e) => updateExperience(exp.id, { endDate:   e.target.value })} placeholder="2024-06" />
              )}
            </div>

            <Textarea
              label="Descripción"
              value={exp.description}
              onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
              placeholder="Describe tus responsabilidades..."
              rows={2}
            />

            <div className="space-y-1">
              <label className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Logros (uno por línea)</label>
              <textarea
                value={exp.highlights.join('\n')}
                onChange={(e) => updateExperience(exp.id, { highlights: e.target.value.split('\n').filter(Boolean) })}
                placeholder="• Lideré la migración a microservicios..."
                rows={3}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-md text-sm text-white placeholder-gray-600 px-2.5 py-1.5 focus:outline-none focus:border-blue-500 transition-colors resize-none leading-relaxed"
              />
            </div>
          </div>
        ))}

        <Button variant="secondary" size="sm" onClick={() => addExperience()} className="w-full justify-center border-dashed">
          <Plus size={14} /> Añadir experiencia
        </Button>
      </div>
    </CollapsibleSection>
  );
}
