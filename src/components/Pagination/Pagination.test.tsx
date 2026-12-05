/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Pagination } from './index';

describe('Pagination', () => {
  it('retorna null si totalPages <= 1', () => {
    const onPageChange = vi.fn();
    const { container, rerender } = render(
      <Pagination currentPage={1} totalPages={1} onPageChange={onPageChange} />
    );
    expect(container.firstChild).toBeNull();

    rerender(<Pagination currentPage={1} totalPages={0} onPageChange={onPageChange} />);
    expect(container.firstChild).toBeNull();
  });

  it('regresión algorítmica: siblingCount={2}, totalPages={8}, currentPage={4} renderiza páginas y NO devuelve vacío', () => {
    const onPageChange = vi.fn();
    render(
      <Pagination
        currentPage={4}
        totalPages={8}
        siblingCount={2}
        onPageChange={onPageChange}
      />
    );

    const pageButtons = Array.from({ length: 8 }, (_, i) =>
      screen.getByRole('button', { name: `Ir a la página ${i + 1}` })
    );
    expect(pageButtons).toHaveLength(8);
    expect(pageButtons[3]).toHaveAttribute('aria-current', 'page');
    expect(pageButtons[3]).toHaveTextContent('4');

    fireEvent.click(pageButtons[5]);
    expect(onPageChange).toHaveBeenCalledWith(6);
  });

  it('deshabilita botón anterior en página 1 y botón siguiente en la última página', () => {
    const onPageChange = vi.fn();
    const { rerender } = render(
      <Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />
    );

    const prev = screen.getByRole('button', { name: 'Página anterior' });
    const next = screen.getByRole('button', { name: 'Página siguiente' });

    expect(prev).toBeDisabled();
    expect(next).not.toBeDisabled();

    fireEvent.click(prev);
    expect(onPageChange).not.toHaveBeenCalled();

    fireEvent.click(next);
    expect(onPageChange).toHaveBeenCalledWith(2);

    rerender(<Pagination currentPage={5} totalPages={5} onPageChange={onPageChange} />);
    expect(screen.getByRole('button', { name: 'Página anterior' })).not.toBeDisabled();
    expect(screen.getByRole('button', { name: 'Página siguiente' })).toBeDisabled();

    // Click en la página actual no vuelve a disparar onPageChange
    onPageChange.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'Ir a la página 5' }));
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it('soporta labels configurables y forwardRef', () => {
    const ref = React.createRef<HTMLElement>();
    const onPageChange = vi.fn();
    render(
      <Pagination
        ref={ref}
        currentPage={5}
        totalPages={12}
        onPageChange={onPageChange}
        labels={{
          navigation: 'Table pagination',
          previous: 'Previous page',
          next: 'Next page',
          page: (p) => `Go to page ${p}`
        }}
      />
    );

    expect(ref.current).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('navigation', { name: 'Table pagination' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next page' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Go to page 5' })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });
});
