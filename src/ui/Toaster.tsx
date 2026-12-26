import { useEffect, useState } from 'react';
import { CloseIcon, OkIcon, WarnIcon } from './icons';
import { useToasts, type Toast } from './toast';

const DURATION = { ok: 5000, info: 6000, error: 9000 };
/** Con «Deshacer» hay que alcanzar a leer, decidir y llegar al botón. */
const ACTION_DURATION = 10000;

function ToastItem({ toast }: { toast: Toast }) {
  const dismiss = useToasts((s) => s.dismiss);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held) return undefined;
    const timer = setTimeout(() => dismiss(toast.id), toast.action ? ACTION_DURATION : DURATION[toast.kind]);
    return () => clearTimeout(timer);
  }, [held, toast, dismiss]);

  return (
    <li
      className={`toast toast-${toast.kind}`}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {toast.kind === 'error' ? <WarnIcon /> : <OkIcon />}
      <p role={toast.kind === 'error' ? 'alert' : undefined}>{toast.text}</p>
      {toast.action && (
        <button type="button" className="toast-action" onClick={() => { toast.action?.run(); dismiss(toast.id); }}>
          {toast.action.label}
        </button>
      )}
      <button type="button" className="toast-close" aria-label="Cerrar aviso" onClick={() => dismiss(toast.id)}>
        <CloseIcon />
      </button>
    </li>
  );
}

export function Toaster() {
  const toasts = useToasts((s) => s.toasts);
  return (
    <ul className="toaster" aria-live="polite" aria-label="Avisos">
      {toasts.map((t) => <ToastItem key={t.id} toast={t} />)}
    </ul>
  );
}
