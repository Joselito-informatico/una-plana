import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import type { MonthYear } from '../domain/cv';
import { MONTHS } from '../domain/format';

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> & {
  label: string;
  value: string;
  onValue: (value: string) => void;
  hint?: string;
  error?: string;
};

export function TextField({ label, value, onValue, hint, error, ...input }: TextFieldProps) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {hint && <p className="hint" id={`${id}-hint`}>{hint}</p>}
      <input {...input} id={id} value={value} maxLength={200} aria-describedby={describedBy} aria-invalid={error ? true : undefined} onChange={(e) => onValue(e.target.value)} />
      {error && <p className="error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

type TextAreaProps = { label: string; value: string; onValue: (value: string) => void; hint?: string; rows?: number; placeholder?: string };

export function TextArea({ label, value, onValue, hint, rows = 5, placeholder }: TextAreaProps) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {hint && <p className="hint" id={`${id}-hint`}>{hint}</p>}
      <textarea id={id} rows={rows} value={value} maxLength={3000} placeholder={placeholder} aria-describedby={hint ? `${id}-hint` : undefined} onChange={(e) => onValue(e.target.value)} />
    </div>
  );
}

export function Checkbox({ checked, onValue, children }: { checked: boolean; onValue: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={(e) => onValue(e.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

const thisYear = new Date().getFullYear();
const YEARS = Array.from({ length: 65 }, (_, i) => thisYear + 6 - i);

export function YearField({ label, value, onValue, future = false }: { label: string; value: number | null; onValue: (v: number | null) => void; future?: boolean }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value ?? ''} onChange={(e) => onValue(e.target.value ? Number(e.target.value) : null)}>
        <option value="">Año</option>
        {YEARS.filter((y) => future || y <= thisYear || y === value).map((y) => <option key={y}>{y}</option>)}
        {value !== null && !YEARS.includes(value) && <option>{value}</option>}
      </select>
    </div>
  );
}

/** Mes y año. Al elegir solo uno se completa el otro con un valor razonable, que se puede cambiar. */
export function MonthYearField({ label, value, onValue }: { label: string; value: MonthYear | null; onValue: (v: MonthYear | null) => void }) {
  return (
    <fieldset className="field month-year">
      <legend>{label}</legend>
      <select aria-label={`Mes, ${label.toLowerCase()}`} value={value?.month ?? ''} onChange={(e) => onValue(e.target.value ? { month: Number(e.target.value), year: value?.year ?? thisYear } : null)}>
        <option value="">Mes</option>
        {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
      </select>
      <select aria-label={`Año, ${label.toLowerCase()}`} value={value?.year ?? ''} onChange={(e) => onValue(e.target.value ? { month: value?.month ?? 1, year: Number(e.target.value) } : null)}>
        <option value="">Año</option>
        {YEARS.filter((y) => y <= thisYear || y === value?.year).map((y) => <option key={y}>{y}</option>)}
        {value && !YEARS.includes(value.year) && <option>{value.year}</option>}
      </select>
    </fieldset>
  );
}
