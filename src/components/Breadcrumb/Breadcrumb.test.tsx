/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Breadcrumb } from './index';

describe('Breadcrumb', () => {
  it('retorna null cuando items está vacío', () => {
    const { container } = render(<Breadcrumb items={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('renderiza ítem intermedio sin href/onClick como <span> y último ítem con aria-current="page"', () => {
    render(
      <Breadcrumb
        items={[
          { label: 'Inicio', href: '/' },
          { label: 'Configuración' },
          { label: 'Seguridad', href: '/ignorado-por-ultimo' }
        ]}
      />
    );

    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(nav).toBeInTheDocument();

    // Ítem 1: enlace
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');

    // Ítem intermedio sin href ni onClick: <span>, no <a> ni <button>
    const middleLabel = screen.getByText('Configuración');
    expect(middleLabel.closest('a')).toBeNull();
    expect(middleLabel.closest('button')).toBeNull();
    expect(middleLabel.parentElement?.tagName).toBe('SPAN');

    // Último ítem: <span aria-current="page">
    const current = screen.getByText('Seguridad').closest('[aria-current="page"]');
    expect(current).not.toBeNull();
    expect(current?.tagName).toBe('SPAN');
    expect(current?.closest('a')).toBeNull();
  });

  it('no bloquea Ctrl+Click ni Meta+Click en enlaces con href + onClick, pero intercepta click normal', () => {
    const onNavigate = vi.fn();
    render(
      <Breadcrumb
        items={[
          { label: 'Clientes', href: '#clientes', onClick: onNavigate },
          { label: 'Detalle' }
        ]}
      />
    );

    const link = screen.getByRole('link', { name: 'Clientes' });

    // Ctrl+Click no bloqueado (defaultPrevented === false y no ejecuta onClick SPA)
    const ctrlEvent = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true });
    link.dispatchEvent(ctrlEvent);
    expect(ctrlEvent.defaultPrevented).toBe(false);
    expect(onNavigate).not.toHaveBeenCalled();

    // Meta+Click tampoco bloqueado
    const metaEvent = new MouseEvent('click', { bubbles: true, cancelable: true, metaKey: true });
    link.dispatchEvent(metaEvent);
    expect(metaEvent.defaultPrevented).toBe(false);
    expect(onNavigate).not.toHaveBeenCalled();

    // Click normal sí intercepta y llama a onClick
    const normalEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
    link.dispatchEvent(normalEvent);
    expect(normalEvent.defaultPrevented).toBe(true);
    expect(onNavigate).toHaveBeenCalledTimes(1);
  });

  it('marca los separadores con aria-hidden="true"', () => {
    const { container } = render(
      <Breadcrumb
        separator="/"
        items={[{ label: 'A', href: '/a' }, { label: 'B', href: '/b' }, { label: 'C' }]}
      />
    );

    const separators = container.querySelectorAll('li > span[aria-hidden="true"]');
    expect(separators).toHaveLength(2);
    separators.forEach((sep) => {
      expect(sep).toHaveAttribute('aria-hidden', 'true');
      expect(sep).toHaveTextContent('/');
    });
  });

  it('renderiza botón para ítems con solo onClick y soporta forwardRef', () => {
    const ref = React.createRef<HTMLElement>();
    const onStepBack = vi.fn();
    render(
      <Breadcrumb
        ref={ref}
        ariaLabel="Ruta de navegación"
        items={[
          { label: 'Volver al listado', onClick: onStepBack },
          { label: 'Turno #102' }
        ]}
      />
    );

    expect(ref.current).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('navigation', { name: 'Ruta de navegación' })).toBeInTheDocument();

    const btn = screen.getByRole('button', { name: 'Volver al listado' });
    fireEvent.click(btn);
    expect(onStepBack).toHaveBeenCalledTimes(1);
  });
});
