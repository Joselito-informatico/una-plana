import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { emptyCv } from './domain/cv';
import { EXAMPLE_CV } from './domain/example';
import { useCv } from './store/useCv';
import { useToasts } from './ui/toast';

async function visit(step: string) {
  await act(async () => {
    location.hash = `#/${step}`;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
}

beforeEach(async () => {
  localStorage.clear();
  useCv.setState({ cv: emptyCv() });
  useToasts.setState({ toasts: [] });
  location.hash = '';
});

describe('Una Plana', () => {
  it('parte en la bienvenida, sin mostrar código, y lleva al primer paso', async () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Haz tu currículum en una plana');
    expect(document.body.textContent).not.toMatch(/json|código/i);
    await userEvent.click(screen.getByRole('button', { name: 'Empezar' }));
    await waitFor(() => expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Partamos por ti'));
  });

  it('guarda lo escrito en el navegador', async () => {
    render(<App />);
    await visit('datos');
    await userEvent.type(screen.getByLabelText('Nombre y apellido'), 'Ana Pérez');
    expect(localStorage.getItem('una-plana')).toContain('Ana Pérez');
  });

  it('quitar un trabajo muestra un aviso y se puede deshacer en su lugar', async () => {
    useCv.setState({ cv: EXAMPLE_CV });
    render(<App />);
    await visit('experiencia');
    await userEvent.click(screen.getByRole('button', { name: 'Quitar Asistente administrativa' }));
    expect(useCv.getState().cv.jobs.map((j) => j.id)).toEqual(['j2']);
    await userEvent.click(within(screen.getByRole('list', { name: 'Avisos' })).getByRole('button', { name: 'Deshacer' }));
    expect(useCv.getState().cv.jobs.map((j) => j.id)).toEqual(['j1', 'j2']);
  });

  it('un archivo que no es una copia no cambia nada', async () => {
    useCv.setState({ cv: EXAMPLE_CV });
    render(<App />);
    await visit('descarga');
    await userEvent.upload(screen.getByLabelText('Archivo de la copia'), new File(['{}'], 'otro.json', { type: 'application/json' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('no es una copia de Una Plana');
    expect(useCv.getState().cv).toEqual(EXAMPLE_CV);
  });

  it('el diseño elegido se mantiene al seguir escribiendo', async () => {
    useCv.setState({ cv: EXAMPLE_CV });
    render(<App />);
    await visit('descarga');
    await userEvent.click(screen.getByRole('radio', { name: /Clásico/ }));
    await visit('datos');
    await userEvent.type(screen.getByLabelText('Nombre y apellido'), ' Soto');
    expect(useCv.getState().cv.style.design).toBe('clasico');
  });

  it('avisa si el navegador no puede guardar', async () => {
    render(<App />);
    await visit('datos');
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new DOMException('lleno', 'QuotaExceededError'); });
    await userEvent.type(screen.getByLabelText('Nombre y apellido'), 'Ana');
    setItem.mockRestore();
    expect(screen.getAllByRole('alert')).toHaveLength(1);
    expect(screen.getByRole('alert')).toHaveTextContent('no está guardando');
  });
});
