/* Developed by FireSeed - Fueling Innovation */
import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Switch } from './Switch';

describe('Switch Component', () => {
  it('funciona en modo uncontrolled con defaultChecked y actualiza aria-checked', () => {
    const onChange = vi.fn();
    render(<Switch label="Notificaciones" defaultChecked={true} onChange={onChange} />);

    const switchEl = screen.getByRole('switch', { name: 'Notificaciones' });
    expect(switchEl).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(switchEl);
    expect(switchEl).toHaveAttribute('aria-checked', 'false');
    expect(onChange).toHaveBeenCalledWith(false);

    fireEvent.click(switchEl);
    expect(switchEl).toHaveAttribute('aria-checked', 'true');
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('funciona en modo controlled (checked + onChange)', () => {
    const onChangeSpy = vi.fn();

    function ControlledSwitch() {
      const [checked, setChecked] = useState(false);
      return (
        <Switch
          label="Modo oscuro"
          checked={checked}
          onChange={(next) => {
            onChangeSpy(next);
            setChecked(next);
          }}
        />
      );
    }

    render(<ControlledSwitch />);
    const switchEl = screen.getByRole('switch', { name: 'Modo oscuro' });
    expect(switchEl).toHaveAttribute('aria-checked', 'false');

    fireEvent.click(switchEl);
    expect(onChangeSpy).toHaveBeenCalledWith(true);
    expect(switchEl).toHaveAttribute('aria-checked', 'true');
  });

  it('no muta aria-checked en modo controlled si el padre no actualiza checked', () => {
    const onChange = vi.fn();
    render(<Switch label="Bloqueado por estado" checked={false} onChange={onChange} />);

    const switchEl = screen.getByRole('switch', { name: 'Bloqueado por estado' });
    fireEvent.click(switchEl);

    expect(onChange).toHaveBeenCalledWith(true);
    expect(switchEl).toHaveAttribute('aria-checked', 'false');
  });

  it('expone role="switch", aria-checked, aria-labelledby y aria-describedby correctamente', () => {
    render(
      <Switch
        label="Alertas por correo"
        description="Recibí resúmenes semanales"
      />
    );

    const switchEl = screen.getByRole('switch', { name: 'Alertas por correo' });
    const labelEl = screen.getByText('Alertas por correo');
    const descEl = screen.getByText('Recibí resúmenes semanales');

    expect(switchEl).toHaveAttribute('aria-checked', 'false');
    expect(switchEl).toHaveAttribute('aria-labelledby', labelEl.id);
    expect(switchEl).toHaveAttribute('aria-describedby', descEl.id);
  });

  it('es un <button type="button"> enfocable compatible con activación de teclado Space y Enter', () => {
    const onChange = vi.fn();
    const onKeyDown = vi.fn();
    render(<Switch label="Teclado" onChange={onChange} onKeyDown={onKeyDown} />);

    const switchEl = screen.getByRole('switch', { name: 'Teclado' });
    expect(switchEl.tagName).toBe('BUTTON');
    expect(switchEl).toHaveAttribute('type', 'button');

    switchEl.focus();
    expect(switchEl).toHaveFocus();

    // Space y Enter no deben ser bloqueados con preventDefault para preservar activación nativa de <button>
    const spaceNotPrevented = fireEvent.keyDown(switchEl, { key: ' ', code: 'Space' });
    const enterNotPrevented = fireEvent.keyDown(switchEl, { key: 'Enter', code: 'Enter' });

    expect(spaceNotPrevented).toBe(true);
    expect(enterNotPrevented).toBe(true);
    expect(onKeyDown).toHaveBeenCalledTimes(2);

    // La activación nativa de Space/Enter en <button> despacha click
    fireEvent.click(switchEl);
    expect(switchEl).toHaveAttribute('aria-checked', 'true');
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('bloquea la interacción cuando disabled=true', () => {
    const onChange = vi.fn();
    render(<Switch label="Deshabilitado" disabled onChange={onChange} />);

    const switchEl = screen.getByRole('switch', { name: 'Deshabilitado' });
    expect(switchEl).toBeDisabled();
    expect(switchEl).toHaveAttribute('aria-disabled', 'true');

    fireEvent.click(switchEl);
    fireEvent.click(screen.getByText('Deshabilitado'));

    expect(onChange).not.toHaveBeenCalled();
    expect(switchEl).toHaveAttribute('aria-checked', 'false');
  });

  it('soporta forwardRef apuntando al HTMLButtonElement', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Switch ref={ref} label="Ref Switch" />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current).toHaveAttribute('role', 'switch');
  });
});
