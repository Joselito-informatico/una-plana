import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PlusIcon } from './icons';
import { toast } from './toast';

type Props<T extends { id: string }> = {
  items: T[];
  onItems: (update: (items: T[]) => T[]) => void;
  create: () => T;
  /** Nombre y detalle con que se reconoce cada elemento cuando está cerrado. */
  summary: (item: T) => { title: string; detail: string };
  addLabel: string;
  addMoreLabel: string;
  removedText: string;
  children: (item: T, set: (patch: Partial<T>) => void) => ReactNode;
};

/** Lista en la que se edita un elemento a la vez, para no mostrar todos los campos juntos. */
export function ItemList<T extends { id: string }>({ items, onItems, create, summary, addLabel, addMoreLabel, removedText, children }: Props<T>) {
  const [openId, setOpenId] = useState<string | null>(null);
  const openRef = useRef<HTMLLIElement>(null);
  const addRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    openRef.current?.querySelector<HTMLElement>('input, select, textarea')?.focus();
  }, [openId]);

  function add() {
    const item = create();
    onItems((list) => [...list, item]);
    setOpenId(item.id);
  }

  function close() {
    setOpenId(null);
    addRef.current?.focus();
  }

  function remove(item: T) {
    const index = items.findIndex((i) => i.id === item.id);
    onItems((list) => list.filter((i) => i.id !== item.id));
    if (openId === item.id) setOpenId(null);
    addRef.current?.focus();
    toast.info(removedText, {
      label: 'Deshacer',
      run: () => onItems((list) => list.some((i) => i.id === item.id) ? list : [...list.slice(0, index), item, ...list.slice(index)]),
    });
  }

  return (
    <div className="items">
      {items.length > 0 && (
        <ul className="items-list">
          {items.map((item) => {
            const { title, detail } = summary(item);
            if (item.id === openId) {
              return (
                <li key={item.id} className="item-open" ref={openRef}>
                  {children(item, (patch) => onItems((list) => list.map((i) => (i.id === item.id ? { ...i, ...patch } : i))))}
                  <div className="item-actions">
                    <button type="button" className="button button-soft" onClick={close}>Listo</button>
                    <button type="button" className="text-button" onClick={() => remove(item)}>Quitar</button>
                  </div>
                </li>
              );
            }
            return (
              <li key={item.id} className="item-closed">
                <div>
                  <strong>{title}</strong>
                  {detail && <span>{detail}</span>}
                </div>
                <button type="button" className="text-button" onClick={() => setOpenId(item.id)} aria-label={`Editar ${title}`}>Editar</button>
                <button type="button" className="text-button" onClick={() => remove(item)} aria-label={`Quitar ${title}`}>Quitar</button>
              </li>
            );
          })}
        </ul>
      )}
      <button type="button" ref={addRef} className="button button-add" onClick={add}>
        <PlusIcon /> {items.length ? addMoreLabel : addLabel}
      </button>
    </div>
  );
}
