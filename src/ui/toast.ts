import { create } from 'zustand';

export type ToastKind = 'ok' | 'info' | 'error';
export type Toast = {
  id: number;
  kind: ToastKind;
  text: string;
  action?: { label: string; run: () => void };
};

type ToastState = { toasts: Toast[]; push: (t: Omit<Toast, 'id'>) => void; dismiss: (id: number) => void };

let nextId = 1;

export const useToasts = create<ToastState>((set) => ({
  toasts: [],
  // Un aviso repetido reemplaza al anterior, y nunca hay más de tres a la vez.
  push: (t) => set((s) => ({
    toasts: [...s.toasts.filter((x) => x.text !== t.text), { ...t, id: nextId++ }].slice(-3),
  })),
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

const show = (kind: ToastKind) => (text: string, action?: Toast['action']) =>
  useToasts.getState().push({ kind, text, action });

export const toast = { ok: show('ok'), info: show('info'), error: show('error') };
