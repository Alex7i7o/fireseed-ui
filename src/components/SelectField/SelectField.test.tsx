/* Developed by FireSeed - Fueling Innovation */
import React, { useState } from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeAll } from 'vitest';
import { SelectField, type SelectOption } from './SelectField';

const OPTIONS: SelectOption[] = [
  { value: 'ar', label: 'Argentina' },
  { value: 'cl', label: 'Chile', disabled: true },
  { value: 'uy', label: 'Uruguay' },
  { value: 'mx', label: 'México' }
];

describe('SelectField Component', () => {
  beforeAll(() => {
    if (!HTMLElement.prototype.scrollIntoView) {
      HTMLElement.prototype.scrollIntoView = vi.fn();
    }
  });

  it('abre y cierra el listbox con click y selecciona una opción en modo uncontrolled', async () => {
    const onChange = vi.fn();
    render(
      <SelectField
        label="País"
        options={OPTIONS}
        placeholder="Elegí un país"
        onChange={onChange}
      />
    );

    const trigger = screen.getByRole('combobox', { name: 'País' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveTextContent('Elegí un país');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('option', { name: 'Uruguay' }));
    expect(onChange).toHaveBeenCalledWith('uy');
    expect(trigger).toHaveTextContent('Uruguay');

    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('navega con ArrowDown, ArrowUp, Enter y Escape saltando opciones disabled', async () => {
    const onChange = vi.fn();
    render(<SelectField label="País" options={OPTIONS} onChange={onChange} />);

    const trigger = screen.getByRole('combobox', { name: 'País' });
    trigger.focus();

    // ArrowDown abre y resalta el primer habilitado (index 0: Argentina)
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    const optAr = screen.getByRole('option', { name: 'Argentina' });
    const optUy = screen.getByRole('option', { name: 'Uruguay' });
    const optMx = screen.getByRole('option', { name: 'México' });

    expect(trigger).toHaveAttribute('aria-activedescendant', optAr.id);

    // ArrowDown salta "Chile" (disabled) y pasa a "Uruguay"
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    expect(trigger).toHaveAttribute('aria-activedescendant', optUy.id);

    // ArrowDown pasa a "México"
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    expect(trigger).toHaveAttribute('aria-activedescendant', optMx.id);

    // ArrowUp vuelve a "Uruguay"
    fireEvent.keyDown(trigger, { key: 'ArrowUp' });
    expect(trigger).toHaveAttribute('aria-activedescendant', optUy.id);

    // Enter selecciona "Uruguay"
    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith('uy');
    expect(trigger).toHaveTextContent('Uruguay');

    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    // Reabrir y cerrar con Escape sin cambiar selección
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    fireEvent.keyDown(trigger, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('no selecciona una opción con disabled=true al hacer click', () => {
    const onChange = vi.fn();
    render(<SelectField label="País" options={OPTIONS} onChange={onChange} />);

    const trigger = screen.getByRole('combobox', { name: 'País' });
    fireEvent.click(trigger);

    const disabledOption = screen.getByRole('option', { name: 'Chile' });
    expect(disabledOption).toHaveAttribute('aria-disabled', 'true');

    fireEvent.click(disabledOption);
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('muestra emptyText cuando la lista de opciones está vacía', () => {
    render(
      <SelectField
        label="Categoría"
        options={[]}
        emptyText="No hay resultados disponibles"
      />
    );

    fireEvent.click(screen.getByRole('combobox', { name: 'Categoría' }));
    expect(screen.getByText('No hay resultados disponibles')).toBeInTheDocument();
  });

  it('funciona correctamente en modo controlled', async () => {
    const onChangeSpy = vi.fn();

    function ControlledSelect() {
      const [val, setVal] = useState('ar');
      return (
        <SelectField
          label="Región"
          options={OPTIONS}
          value={val}
          onChange={(next) => {
            onChangeSpy(next);
            setVal(next);
          }}
        />
      );
    }

    render(<ControlledSelect />);
    const trigger = screen.getByRole('combobox', { name: 'Región' });
    expect(trigger).toHaveTextContent('Argentina');

    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole('option', { name: 'México' }));

    expect(onChangeSpy).toHaveBeenCalledWith('mx');
    expect(trigger).toHaveTextContent('México');

    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  it('no modifica el valor mostrado en modo controlled si el padre no actualiza value', () => {
    const onChange = vi.fn();
    render(<SelectField label="Fijo" options={OPTIONS} value="ar" onChange={onChange} />);

    const trigger = screen.getByRole('combobox', { name: 'Fijo' });
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole('option', { name: 'Uruguay' }));

    expect(onChange).toHaveBeenCalledWith('uy');
    expect(trigger).toHaveTextContent('Argentina');
  });

  it('respeta defaultValue en modo uncontrolled y soporta forwardRef', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <SelectField
        ref={ref}
        label="Inicial"
        options={OPTIONS}
        defaultValue="mx"
        name="country"
      />
    );

    expect(screen.getByRole('combobox', { name: 'Inicial' })).toHaveTextContent('México');
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    const hiddenInput = ref.current?.querySelector('input[type="hidden"][name="country"]');
    expect(hiddenInput).toHaveValue('mx');
  });
});
