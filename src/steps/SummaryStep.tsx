import { useCv } from '../store/useCv';
import { TextArea } from '../ui/fields';

export function SummaryStep() {
  const summary = useCv((s) => s.cv.summary);
  const change = useCv((s) => s.change);
  return (
    <>
      <TextArea
        label="Preséntate en tres líneas" rows={6} value={summary}
        onValue={(value) => change((cv) => ({ ...cv, summary: value }))}
        hint="Va arriba, justo debajo de tu nombre. Si no sabes por dónde partir, responde estas preguntas:"
      />
      <ul className="prompts">
        <li>¿Hace cuánto trabajas en esto, o qué estás terminando de estudiar?</li>
        <li>¿Qué hiciste que te haya dejado orgulloso u orgullosa?</li>
        <li>¿Qué trabajo buscas ahora?</li>
      </ul>
      <p className="note">Es opcional. Una hoja sin presentación es mejor que una con frases que no dicen nada.</p>
    </>
  );
}
