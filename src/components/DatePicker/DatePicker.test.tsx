/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { DatePicker } from './index';

describe('DatePicker', () => {
  it('abre el popover desde <button role="combobox"> y elige un día llamando a onChange(Date)', async () => {
    const onChange = vi.fn();
    const baseDate = new Date(2026, 4, 10);
    const { container } = render(
      <DatePicker label="Fecha de turno" defaultValue={baseDate} onChange={onChange} />
    );

    const combobox = screen.getByRole('combobox', { name: 'Fecha de turno' });
    expect(combobox.tagName).toBe('BUTTON');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(combobox).toHaveAttribute('aria-haspopup', 'dialog');

    fireEvent.click(combobox);
    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('dialog', { name: 'Fecha de turno' })).toBeInTheDocument();

    const day20 = container.querySelector<HTMLButtonElement>('button[data-date="2026-5-20"]');
    expect(day20).toBeInTheDocument();
    fireEvent.click(day20!);

    expect(onChange).toHaveBeenCalledTimes(1);
    const picked = onChange.mock.calls[0][0] as Date;
    expect(picked).toBeInstanceOf(Date);
    expect(picked.getFullYear()).toBe(2026);
    expect(picked.getMonth()).toBe(4);
    expect(picked.getDate()).toBe(20);

    await waitFor(() => {
      expect(combobox).toHaveAttribute('aria-expanded', 'false');
    });
  });

  it('botón limpiar (X) llama a onChange(null) en modo controlado sin abrir el popover', () => {
    const onChange = vi.fn();
    render(
      <DatePicker
        label="Fecha controlada"
        value={new Date(2026, 4, 15)}
        onChange={onChange}
      />
    );

    const combobox = screen.getByRole('combobox', { name: 'Fecha controlada' });
    const clearButton = screen.getByRole('button', { name: 'Limpiar fecha' });
    expect(clearButton).toBeInTheDocument();

    fireEvent.click(clearButton);

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(null);
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(combobox).toHaveFocus();
  });

  it('cierra el popover con Escape y devuelve el foco al combobox', async () => {
    render(<DatePicker label="Fecha límite" />);

    const combobox = screen.getByRole('combobox', { name: 'Fecha límite' });
    fireEvent.click(combobox);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(combobox).toHaveFocus();
  });

  it('muestra mensaje de error accesible con aria-invalid y aria-describedby', () => {
    render(<DatePicker label="Fecha de nacimiento" error="La fecha es obligatoria" />);

    const combobox = screen.getByRole('combobox', { name: 'Fecha de nacimiento' });
    const alert = screen.getByRole('alert');

    expect(alert).toHaveTextContent('La fecha es obligatoria');
    expect(combobox).toHaveAttribute('aria-invalid', 'true');
    expect(combobox).toHaveAttribute('aria-describedby', alert.id);
  });

  it('respeta disabled, locale="en" y forwardRef', () => {
    const ref = React.createRef<HTMLDivElement>();
    const onChange = vi.fn();
    const { rerender } = render(
      <DatePicker
        ref={ref}
        locale="en"
        value={new Date(2026, 4, 15)}
        onChange={onChange}
      />
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(screen.getByRole('button', { name: 'Clear date' })).toBeInTheDocument();

    rerender(
      <DatePicker
        ref={ref}
        locale="en"
        disabled
        value={new Date(2026, 4, 15)}
        onChange={onChange}
      />
    );
    const combobox = screen.getByRole('combobox');
    expect(combobox).toBeDisabled();
    expect(screen.queryByRole('button', { name: 'Clear date' })).not.toBeInTheDocument();
    fireEvent.click(combobox);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
