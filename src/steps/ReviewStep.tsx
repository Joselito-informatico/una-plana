import { reviewCv } from '../domain/reviewCv';
import { STEPS, type StepId } from '../domain/steps';
import { useCv } from '../store/useCv';
import { OkIcon } from '../ui/icons';

export function ReviewStep({ goTo }: { goTo: (step: StepId) => void }) {
  const cv = useCv((s) => s.cv);
  const notices = reviewCv(cv);
  const groups = [
    { title: 'Falta completar', list: notices.filter((n) => n.kind === 'falta') },
    { title: 'Podría quedar mejor', list: notices.filter((n) => n.kind === 'mejora') },
  ].filter((g) => g.list.length);

  if (!groups.length) {
    return <p className="all-good"><OkIcon /> No encontramos nada que corregir. Léela una vez completa y pídele a alguien que también la mire.</p>;
  }
  return (
    <>
      {groups.map(({ title, list }) => (
        <section key={title}>
          <h2 className="sub">{title}</h2>
          <ul className="notices">
            {list.map((n) => (
              <li key={n.id}>
                <p>{n.text}</p>
                <button type="button" className="text-button" onClick={() => goTo(n.step)}>
                  Ir a {STEPS.find((s) => s.id === n.step)?.label.toLowerCase()}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="note">Son sugerencias. Puedes descargar tu currículum igual.</p>
    </>
  );
}
