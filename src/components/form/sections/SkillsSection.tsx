import { useResume, useResumeStore } from '@store/useResumeStore';
import { Button } from '@components/ui/Button';
import { CollapsibleSection } from '@components/ui/CollapsibleSection';
import { Wrench, Plus, Trash2 } from 'lucide-react';
import { cn } from '@lib/utils';

const LEVELS = ['básico', 'intermedio', 'avanzado', 'experto'] as const;

export function SkillsSection() {
  const skills      = useResume().skills;
  const addSkill    = useResumeStore((s) => s.addSkill);
  const setSkills   = useResumeStore((s) => s.setSkills);
  const removeSkill = useResumeStore((s) => s.removeSkill);

  const updateSkill = (id: string, field: string, value: string) => {
    setSkills(skills.map((sk) => sk.id === id ? { ...sk, [field]: value } : sk));
  };

  return (
    <CollapsibleSection title="Habilidades" icon={<Wrench size={16} className="text-yellow-400" />}>
      <div className="space-y-2">
        {skills.map((sk) => (
          <div key={sk.id} className="flex items-center gap-2">
            <input
              value={sk.name}
              onChange={(e) => updateSkill(sk.id, 'name', e.target.value)}
              placeholder="TypeScript"
              className="flex-1 bg-gray-800/60 border border-gray-700 rounded-md text-sm text-white placeholder-gray-600 px-2.5 py-1.5 focus:outline-none focus:border-blue-500 transition-colors"
            />
            <input
              value={sk.category}
              onChange={(e) => updateSkill(sk.id, 'category', e.target.value)}
              placeholder="Categoría"
              className="w-28 bg-gray-800/60 border border-gray-700 rounded-md text-sm text-white placeholder-gray-600 px-2.5 py-1.5 focus:outline-none focus:border-blue-500 transition-colors"
            />
            <select
              value={sk.level ?? ''}
              onChange={(e) => updateSkill(sk.id, 'level', e.target.value)}
              className="w-28 bg-gray-800 border border-gray-700 rounded-md text-xs text-gray-300 px-2 py-1.5 focus:outline-none focus:border-blue-500 transition-colors"
            >
              <option value="">Nivel</option>
              {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
            <Button variant="ghost" size="sm" onClick={() => removeSkill(sk.id)}>
              <Trash2 size={12} className={cn('text-red-500')} />
            </Button>
          </div>
        ))}

        <Button variant="secondary" size="sm" onClick={() => addSkill()} className="w-full justify-center border-dashed">
          <Plus size={14} /> Añadir habilidad
        </Button>
      </div>
    </CollapsibleSection>
  );
}
