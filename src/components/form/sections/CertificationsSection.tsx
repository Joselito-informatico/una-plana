import { useResume, useResumeStore } from '@store/useResumeStore';
import { Input } from '@components/ui/Input';
import { Button } from '@components/ui/Button';
import { CollapsibleSection } from '@components/ui/CollapsibleSection';
import { Award, Plus, Trash2 } from 'lucide-react';

export function CertificationsSection() {
  const certifications      = useResume().certifications;
  const addCertification    = useResumeStore((s) => s.addCertification);
  const updateCertification = useResumeStore((s) => s.updateCertification);
  const removeCertification = useResumeStore((s) => s.removeCertification);

  return (
    <CollapsibleSection title="Certificaciones" icon={<Award size={16} className="text-orange-400" />}>
      <div className="space-y-4">
        {certifications.map((c) => (
          <div key={c.id} className="pl-3 border-l-2 border-gray-700 hover:border-orange-500 transition-colors space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-gray-400">{c.name || 'Nueva certificación'}</span>
              <Button variant="ghost" size="sm" onClick={() => removeCertification(c.id)}>
                <Trash2 size={12} className="text-red-500" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Input label="Nombre"  value={c.name}   onChange={(e) => updateCertification(c.id, { name:   e.target.value })} placeholder="AWS Solutions Architect" />
              <Input label="Emisor"  value={c.issuer}  onChange={(e) => updateCertification(c.id, { issuer: e.target.value })} placeholder="Amazon Web Services" />
              <Input label="Fecha"   value={c.date}    onChange={(e) => updateCertification(c.id, { date:   e.target.value })} placeholder="2024-03" />
              <Input label="URL"     value={c.url ?? ''} onChange={(e) => updateCertification(c.id, { url:  e.target.value })} placeholder="https://..." />
            </div>
          </div>
        ))}

        <Button variant="secondary" size="sm" onClick={() => addCertification()} className="w-full justify-center border-dashed">
          <Plus size={14} /> Añadir certificación
        </Button>
      </div>
    </CollapsibleSection>
  );
}
