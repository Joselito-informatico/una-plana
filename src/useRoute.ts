import { useSyncExternalStore } from 'react';
import { isStep, type StepId } from './domain/steps';

const read = () => location.hash.replace('#/', '');
const subscribe = (notify: () => void) => {
  window.addEventListener('hashchange', notify);
  return () => window.removeEventListener('hashchange', notify);
};

/** El paso va en la dirección: así funcionan el botón Atrás y recargar la página. */
export function useRoute(): StepId | 'inicio' {
  const hash = useSyncExternalStore(subscribe, read);
  return isStep(hash) ? hash : 'inicio';
}

export const goTo = (route: StepId | 'inicio') => { location.hash = route === 'inicio' ? '#/' : `#/${route}`; };
