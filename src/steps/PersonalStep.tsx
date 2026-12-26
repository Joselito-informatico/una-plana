import { useState } from 'react';
import type { Cv } from '../domain/cv';
import { isEmail } from '../domain/format';
import { useCv } from '../store/useCv';
import { TextField } from '../ui/fields';

export function PersonalStep() {
  const personal = useCv((s) => s.cv.personal);
  const change = useCv((s) => s.change);
  // El correo se revisa al salir del campo, no mientras se escribe.
  const [emailLeft, setEmailLeft] = useState(false);
  const set = (key: keyof Cv['personal']) => (value: string) =>
    change((cv) => ({ ...cv, personal: { ...cv.personal, [key]: value } }));
  const badEmail = emailLeft && personal.email.trim() !== '' && !isEmail(personal.email);

  return (
    <>
      <TextField label="Nombre y apellido" autoComplete="name" value={personal.fullName} onValue={set('fullName')} />
      <TextField label="¿A qué te dedicas?" hint="Tu oficio, tu profesión o el puesto que buscas. Por ejemplo: maestro soldador." value={personal.headline} onValue={set('headline')} />
      <div className="pair">
        <TextField label="Teléfono" type="tel" autoComplete="tel" value={personal.phone} onValue={set('phone')} />
        <TextField label="Ciudad o comuna" autoComplete="address-level2" value={personal.city} onValue={set('city')} />
      </div>
      <TextField
        label="Correo" type="email" autoComplete="email" value={personal.email} onValue={set('email')}
        onBlur={() => setEmailLeft(true)} onFocus={() => setEmailLeft(false)}
        error={badEmail ? 'Parece incompleto. Debería verse como nombre@correo.cl' : undefined}
      />
      <TextField label="Página o LinkedIn (si tienes)" autoComplete="url" inputMode="url" value={personal.link} onValue={set('link')} />
      <p className="note">No pongas tu RUT, tu dirección ni tu estado civil. No hacen falta para postular.</p>
    </>
  );
}
