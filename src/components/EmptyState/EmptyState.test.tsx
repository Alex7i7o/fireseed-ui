/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { EmptyState } from './index';

describe('EmptyState', () => {
  it('renderiza title con heading h3 por defecto y sin description cuando es opcional', () => {
    render(<EmptyState title="No hay turnos programados" />);

    const heading = screen.getByRole('heading', { level: 3, name: 'No hay turnos programados' });
    expect(heading).toBeInTheDocument();
    expect(heading.tagName).toBe('H3');
    expect(screen.queryByText(/crea tu primer/i)).not.toBeInTheDocument();
  });

  it('renderiza description, action y children cuando se proveen', () => {
    const onCreate = vi.fn();
    render(
      <EmptyState
        title="Sin clientes registrados"
        description="Agregá tu primer cliente para comenzar a agendar sesiones."
        icon={<span data-testid="custom-icon">★</span>}
        action={
          <button type="button" onClick={onCreate}>
            Crear cliente
          </button>
        }
      >
        <div data-testid="extra-content">Tip: podés importar un CSV</div>
      </EmptyState>
    );

    expect(
      screen.getByText('Agregá tu primer cliente para comenzar a agendar sesiones.')
    ).toBeInTheDocument();
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    expect(screen.getByTestId('extra-content')).toHaveTextContent('Tip: podés importar un CSV');

    const actionButton = screen.getByRole('button', { name: 'Crear cliente' });
    fireEvent.click(actionButton);
    expect(onCreate).toHaveBeenCalledTimes(1);
  });

  it('soporta cambiar el nivel semántico del título con headingAs', () => {
    const { rerender } = render(<EmptyState title="Sección vacía" headingAs="h2" />);
    expect(screen.getByRole('heading', { level: 2, name: 'Sección vacía' }).tagName).toBe('H2');

    rerender(<EmptyState title="Subsección vacía" headingAs="h4" />);
    expect(screen.getByRole('heading', { level: 4, name: 'Subsección vacía' }).tagName).toBe('H4');

    rerender(<EmptyState title="Texto plano" headingAs="p" />);
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.getByText('Texto plano').tagName).toBe('P');
  });

  it('propaga ...props (ej. role="status", aria-live, data-testid) y className al contenedor raíz', () => {
    render(
      <EmptyState
        title="Sin resultados"
        role="status"
        aria-live="polite"
        data-testid="empty-root"
        className="custom-empty"
      />
    );

    const root = screen.getByRole('status');
    expect(root).toBe(screen.getByTestId('empty-root'));
    expect(root).toHaveAttribute('aria-live', 'polite');
    expect(root.className).toContain('custom-empty');
  });

  it('soporta forwardRef apuntando al elemento div contenedor', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<EmptyState ref={ref} title="Con ref" />);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveTextContent('Con ref');
  });
});
