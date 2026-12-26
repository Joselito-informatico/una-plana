import { useEffect, useRef, type ReactNode } from 'react';

/** Usa el <dialog> del navegador: atrapa el foco, cierra con Escape y devuelve el foco al salir. */
export function Dialog({ title, onClose, children, actions }: { title: string; onClose: () => void; children: ReactNode; actions?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog ref={ref} className="dialog" aria-label={title} onClose={onClose} onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}>
      <div className="dialog-in">
        <header>
          <h2>{title}</h2>
          <button type="button" className="text-button" onClick={() => ref.current?.close()}>Cerrar</button>
        </header>
        {children}
        {actions && <div className="dialog-actions">{actions}</div>}
      </div>
    </dialog>
  );
}
