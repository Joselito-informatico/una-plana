import { useResume, useResumeStore } from '@store/useResumeStore';
import { Input } from '@components/ui/Input';
import { Textarea } from '@components/ui/Textarea';
import { CollapsibleSection } from '@components/ui/CollapsibleSection';
import { User, Mail, Phone, MapPin, Globe, Github, Linkedin } from 'lucide-react';

export function PersonalInfoSection() {
  const personalInfo       = useResume().personalInfo;
  const updatePersonalInfo = useResumeStore((s) => s.updatePersonalInfo);

  return (
    <CollapsibleSection title="Datos Personales" icon={<User size={16} className="text-blue-400" />} defaultOpen>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Nombre"
            value={personalInfo.name}
            onChange={(e) => updatePersonalInfo({ name: e.target.value })}
            placeholder="Tu Nombre Completo"
          />
          <Input
            label="Título"
            value={personalInfo.title}
            onChange={(e) => updatePersonalInfo({ title: e.target.value })}
            placeholder="Desarrollador Full Stack"
          />
        </div>

        <Textarea
          label="Resumen"
          value={personalInfo.summary}
          onChange={(e) => updatePersonalInfo({ summary: e.target.value })}
          placeholder="Perfil profesional..."
          rows={3}
        />

        <div className="grid grid-cols-2 gap-3">
          <Input label="Email"    icon={<Mail    size={12} />} value={personalInfo.email}    onChange={(e) => updatePersonalInfo({ email:    e.target.value })} placeholder="tu@email.com" />
          <Input label="Teléfono" icon={<Phone   size={12} />} value={personalInfo.phone}    onChange={(e) => updatePersonalInfo({ phone:    e.target.value })} placeholder="+1 555 000 0000" />
          <Input label="Ciudad"   icon={<MapPin  size={12} />} value={personalInfo.location} onChange={(e) => updatePersonalInfo({ location: e.target.value })} placeholder="Ciudad, País" />
          <Input label="Web"      icon={<Globe   size={12} />} value={personalInfo.website  ?? ''} onChange={(e) => updatePersonalInfo({ website:  e.target.value })} placeholder="https://tuportafolio.dev" />
          <Input label="GitHub"   icon={<Github  size={12} />} value={personalInfo.github   ?? ''} onChange={(e) => updatePersonalInfo({ github:   e.target.value })} placeholder="https://github.com/usuario" />
          <Input label="LinkedIn" icon={<Linkedin size={12} />} value={personalInfo.linkedin ?? ''} onChange={(e) => updatePersonalInfo({ linkedin: e.target.value })} placeholder="https://linkedin.com/in/perfil" />
        </div>
      </div>
    </CollapsibleSection>
  );
}
