/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { InputField } from './InputField';

describe('InputField Component', () => {
  it('asocia label con id único mediante useId cuando no se provee id', () => {
    render(
      <>
        <InputField label="Correo electrónico" />
        <InputField label="Usuario" />
      </>
    );

    const emailInput = screen.getByLabelText('Correo electrónico');
    const userInput = screen.getByLabelText('Usuario');

    expect(emailInput.id).toBeTruthy();
    expect(userInput.id).toBeTruthy();
    expect(emailInput.id).not.toBe(userInput.id);
  });

  it('respeta un id explícito y vincula el label correctamente', () => {
    render(<InputField id="custom-email" label="Email" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('id', 'custom-email');
  });

  it('muestra error con role="alert", aria-invalid y aria-describedby', () => {
    render(
      <InputField
        label="Contraseña"
        error="La contraseña es requerida"
        helperText="Mínimo 8 caracteres"
      />
    );

    const input = screen.getByLabelText('Contraseña');
    const alert = screen.getByRole('alert');

    expect(alert).toHaveTextContent('La contraseña es requerida');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', alert.id);
    expect(screen.queryByText('Mínimo 8 caracteres')).not.toBeInTheDocument();
  });

  it('muestra helperText y lo enlaza mediante aria-describedby cuando no hay error', () => {
    render(
      <InputField
        label="Nombre"
        helperText="Usa tu nombre completo"
        aria-describedby="extra-hint"
      />
    );

    const input = screen.getByLabelText('Nombre');
    const helper = screen.getByText('Usa tu nombre completo');

    expect(input).not.toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', `extra-hint ${helper.id}`);
  });

  it('permite interactuar y hacer click en rightIcon sin bloquear eventos', () => {
    const handleToggleVisibility = vi.fn();
    render(
      <InputField
        label="Clave"
        leftIcon={<span data-testid="left-icon">@</span>}
        rightIcon={
          <button type="button" onClick={handleToggleVisibility} aria-label="Mostrar clave">
            Ver
          </button>
        }
      />
    );

    const rightButton = screen.getByRole('button', { name: 'Mostrar clave' });
    expect(rightButton.parentElement?.className).not.toContain('pointer-events-none');
    fireEvent.click(rightButton);
    expect(handleToggleVisibility).toHaveBeenCalledTimes(1);

    const leftWrapper = screen.getByTestId('left-icon').parentElement;
    expect(leftWrapper).toHaveAttribute('aria-hidden', 'true');
    expect(leftWrapper?.className).toContain('pointer-events-none');
  });

  it('soporta forwardRef apuntando al HTMLInputElement', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<InputField ref={ref} label="Teléfono" placeholder="+54" />);

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    ref.current?.focus();
    expect(ref.current).toHaveFocus();
  });
});
