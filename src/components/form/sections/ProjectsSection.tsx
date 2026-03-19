import { useResume, useResumeStore } from '@store/useResumeStore';
import { Input } from '@components/ui/Input';
import { Textarea } from '@components/ui/Textarea';
import { Button } from '@components/ui/Button';
import { CollapsibleSection } from '@components/ui/CollapsibleSection';
import { FolderGit2, Plus, Trash2 } from 'lucide-react';

export function ProjectsSection() {
  const projects       = useResume().projects;
  const addProject     = useResumeStore((s) => s.addProject);
  const updateProject  = useResumeStore((s) => s.updateProject);
  const removeProject  = useResumeStore((s) => s.removeProject);

  return (
    <CollapsibleSection title="Proyectos" icon={<FolderGit2 size={16} className="text-pink-400" />}>
      <div className="space-y-4">
        {projects.map((p) => (
          <div key={p.id} className="pl-3 border-l-2 border-gray-700 hover:border-pink-500 transition-colors space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-gray-400">{p.name || 'Nuevo proyecto'}</span>
              <Button variant="ghost" size="sm" onClick={() => removeProject(p.id)}>
                <Trash2 size={12} className="text-red-500" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Input label="Nombre" value={p.name} onChange={(e) => updateProject(p.id, { name: e.target.value })} placeholder="Mi Proyecto" />
              <Input label="URL"    value={p.url ?? ''} onChange={(e) => updateProject(p.id, { url: e.target.value })} placeholder="https://github.com/..." />
            </div>
            <Textarea label="Descripción" value={p.description} onChange={(e) => updateProject(p.id, { description: e.target.value })} placeholder="Descripción del proyecto..." rows={2} />
            <div className="space-y-1">
              <label className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Tecnologías (separadas por coma)</label>
              <input
                value={p.technologies.join(', ')}
                onChange={(e) => updateProject(p.id, { technologies: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })}
                placeholder="React, TypeScript, Vite"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-md text-sm text-white placeholder-gray-600 px-2.5 py-1.5 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>
        ))}

        <Button variant="secondary" size="sm" onClick={() => addProject()} className="w-full justify-center border-dashed">
          <Plus size={14} /> Añadir proyecto
        </Button>
      </div>
    </CollapsibleSection>
  );
}
