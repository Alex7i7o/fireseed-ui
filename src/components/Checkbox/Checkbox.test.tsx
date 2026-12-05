/* Developed by FireSeed - Fueling Innovation */
import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Checkbox } from './Checkbox';

describe('Checkbox Component', () => {
  it('funciona en modo uncontrolled con defaultChecked y dispara onChange', () => {
    const onChange = vi.fn();
    render(<Checkbox label="Recordarme" defaultChecked={false} onChange={onChange} />);

    const input = screen.getByRole('checkbox', { name: 'Recordarme' }) as HTMLInputElement;
    expect(input.checked).toBe(false);

    fireEvent.click(input);
    expect(input.checked).toBe(true);
    expect(onChange).toHaveBeenCalledWith(true);

    fireEvent.click(input);
    expect(input.checked).toBe(false);
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it('funciona en modo controlled (checked + onChange)', () => {
    const onChangeSpy = vi.fn();

    function ControlledCheckbox() {
      const [checked, setChecked] = useState(true);
      return (
        <Checkbox
          label="Suscripción"
          checked={checked}
          onChange={(next) => {
            onChangeSpy(next);
            setChecked(next);
          }}
        />
      );
    }

    render(<ControlledCheckbox />);
    const input = screen.getByRole('checkbox', { name: 'Suscripción' }) as HTMLInputElement;
    expect(input.checked).toBe(true);

    fireEvent.click(input);
    expect(onChangeSpy).toHaveBeenCalledWith(false);
    expect(input.checked).toBe(false);
  });

  it('sincroniza la propiedad DOM indeterminate y aria-checked="mixed"', () => {
    const { rerender } = render(<Checkbox label="Seleccionar todo" indeterminate />);

    const input = screen.getByRole('checkbox', { name: 'Seleccionar todo' }) as HTMLInputElement;
    expect(input.indeterminate).toBe(true);
    expect(input).toHaveAttribute('aria-checked', 'mixed');

    rerender(<Checkbox label="Seleccionar todo" indeterminate={false} />);
    expect(input.indeterminate).toBe(false);
    expect(input).not.toHaveAttribute('aria-checked', 'mixed');
  });

  it('permite hacer click en un enlace dentro del label sin ser bloqueado por preventDefault', () => {
    let wasDefaultPrevented: boolean | null = null;
    const handleLinkClick = vi.fn((event: React.MouseEvent<HTMLAnchorElement>) => {
      wasDefaultPrevented = event.defaultPrevented;
    });

    render(
      <Checkbox
        label={
          <>
            Acepto los{' '}
            <a href="#terminos" onClick={handleLinkClick}>
              términos y condiciones
            </a>
          </>
        }
      />
    );

    const link = screen.getByRole('link', { name: 'términos y condiciones' });
    const notCanceled = fireEvent.click(link);

    expect(handleLinkClick).toHaveBeenCalledTimes(1);
    expect(wasDefaultPrevented).toBe(false);
    expect(notCanceled).toBe(true);
  });

  it('muestra error con role="alert", aria-invalid="true" y aria-describedby', () => {
    render(
      <Checkbox
        label="Política de privacidad"
        description="Requerido para continuar"
        error="Debés aceptar la política"
      />
    );

    const input = screen.getByRole('checkbox', { name: /política de privacidad/i });
    const alert = screen.getByRole('alert');
    const description = screen.getByText('Requerido para continuar');

    expect(alert).toHaveTextContent('Debés aceptar la política');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', `${description.id} ${alert.id}`);
  });

  it('soporta forwardRef apuntando al HTMLInputElement manteniendo indeterminate', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Checkbox ref={ref} label="Con ref" indeterminate />);

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.type).toBe('checkbox');
    expect(ref.current?.indeterminate).toBe(true);
  });
});
