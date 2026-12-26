import { create } from 'zustand';
import { persist, type PersistStorage } from 'zustand/middleware';
import { emptyCv, hasContent, type Cv } from '../domain/cv';
import { parseCv } from '../domain/parseCv';
import { toast } from '../ui/toast';

type CvState = {
  cv: Cv;
  change: (update: (cv: Cv) => Cv) => void;
  replace: (cv: Cv) => void;
};

let warned = false;

/** Si el navegador no deja guardar, se avisa una vez: perder el trabajo en silencio es peor. */
const storage: PersistStorage<{ cv: Cv }> = {
  getItem: (key) => {
    try {
      const raw = localStorage.getItem(key);
      const saved: unknown = raw ? JSON.parse(raw) : null;
      const state = (saved as { state?: { cv?: unknown } } | null)?.state;
      return state ? { state: { cv: parseCv(state.cv) }, version: 0 } : null;
    } catch {
      return null;
    }
  },
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      warned = false;
    } catch {
      if (!warned) toast.error('Tu navegador no está guardando los cambios. Descarga tu PDF o una copia antes de cerrar.');
      warned = true;
    }
  },
  removeItem: (key) => {
    try { localStorage.removeItem(key); } catch { /* sin almacenamiento no hay nada que borrar */ }
  },
};

export const useCv = create<CvState>()(
  persist(
    (set) => ({
      cv: emptyCv(),
      change: (update) => set((s) => ({ cv: update(s.cv) })),
      replace: (cv) => set({ cv }),
    }),
    { name: 'una-plana', storage, partialize: ({ cv }) => ({ cv }) },
  ),
);

/** Cambia el currículum completo y ofrece volver al anterior. */
export function replaceWithUndo(cv: Cv, message: string) {
  const { cv: previous, replace } = useCv.getState();
  replace(cv);
  toast.ok(message, hasContent(previous) ? { label: 'Deshacer', run: () => replace(previous) } : undefined);
}
