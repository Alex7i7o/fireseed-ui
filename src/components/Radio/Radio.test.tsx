/* Developed by FireSeed - Fueling Innovation */
import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Radio, RadioGroup } from './index';

describe('Radio & RadioGroup Components', () => {
  it('funciona en modo uncontrolled con defaultValue y selecciona por click', () => {
    const onChange = vi.fn();
    render(
      <RadioGroup label="Plan" defaultValue="pro" onChange={onChange}>
        <Radio value="free" label="Gratis" />
        <Radio value="pro" label="Profesional" />
        <Radio value="enterprise" label="Empresa" />
      </RadioGroup>
    );

    const free = screen.getByRole('radio', { name: 'Gratis' }) as HTMLInputElement;
    const pro = screen.getByRole('radio', { name: 'Profesional' }) as HTMLInputElement;
    const enterprise = screen.getByRole('radio', { name: 'Empresa' }) as HTMLInputElement;

    expect(pro.checked).toBe(true);
    expect(free.checked).toBe(false);

    fireEvent.click(enterprise);
    expect(onChange).toHaveBeenCalledWith('enterprise');
    expect(enterprise.checked).toBe(true);
    expect(pro.checked).toBe(false);
  });

  it('funciona en modo controlled (value + onChange)', () => {
    const onChangeSpy = vi.fn();

    function ControlledRadios() {
      const [plan, setPlan] = useState('monthly');
      return (
        <RadioGroup
          label="Facturación"
          value={plan}
          onChange={(next) => {
            onChangeSpy(next);
            setPlan(next);
          }}
        >
          <Radio value="monthly" label="Mensual" />
          <Radio value="yearly" label="Anual" />
        </RadioGroup>
      );
    }

    render(<ControlledRadios />);
    const monthly = screen.getByRole('radio', { name: 'Mensual' }) as HTMLInputElement;
    const yearly = screen.getByRole('radio', { name: 'Anual' }) as HTMLInputElement;

    expect(monthly.checked).toBe(true);
    fireEvent.click(yearly);

    expect(onChangeSpy).toHaveBeenCalledWith('yearly');
    expect(yearly.checked).toBe(true);
    expect(monthly.checked).toBe(false);
  });

  it('comparte el mismo atributo name en todos los <input type="radio"> del grupo', () => {
    render(
      <RadioGroup name="payment-method" label="Método de pago">
        <Radio value="card" label="Tarjeta" />
        <Radio value="transfer" label="Transferencia" />
      </RadioGroup>
    );

    const radios = screen.getAllByRole('radio') as HTMLInputElement[];
    expect(radios).toHaveLength(2);
    expect(radios[0].name).toBe('payment-method');
    expect(radios[1].name).toBe('payment-method');
  });

  it('genera un name compartido automáticamente cuando no se pasa la prop name', () => {
    render(
      <RadioGroup label="Auto name">
        <Radio value="a" label="Opción A" />
        <Radio value="b" label="Opción B" />
      </RadioGroup>
    );

    const radios = screen.getAllByRole('radio') as HTMLInputElement[];
    expect(radios[0].name).toBeTruthy();
    expect(radios[0].name).toBe(radios[1].name);
  });

  it('respeta disabled a nivel de RadioGroup y a nivel individual de Radio', () => {
    const onGroupChange = vi.fn();
    const { rerender } = render(
      <RadioGroup label="Envío" onChange={onGroupChange}>
        <Radio value="standard" label="Estándar" />
        <Radio value="express" label="Express" disabled />
      </RadioGroup>
    );

    const standard = screen.getByRole('radio', { name: 'Estándar' });
    const express = screen.getByRole('radio', { name: 'Express' });

    expect(standard).not.toBeDisabled();
    expect(express).toBeDisabled();

    fireEvent.click(express);
    expect(onGroupChange).not.toHaveBeenCalled();

    fireEvent.click(standard);
    expect(onGroupChange).toHaveBeenCalledWith('standard');

    // Grupo completamente deshabilitado
    rerender(
      <RadioGroup label="Envío" disabled onChange={onGroupChange}>
        <Radio value="standard" label="Estándar" />
        <Radio value="express" label="Express" />
      </RadioGroup>
    );

    expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-disabled', 'true');
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio).toBeDisabled();
    }
  });

  it('soporta orientation vertical (default) y horizontal', () => {
    const { rerender } = render(
      <RadioGroup label="Dirección">
        <Radio value="1" label="Uno" />
        <Radio value="2" label="Dos" />
      </RadioGroup>
    );

    const group = screen.getByRole('radiogroup', { name: 'Dirección' });
    expect(group).toHaveAttribute('aria-orientation', 'vertical');

    rerender(
      <RadioGroup label="Dirección" orientation="horizontal">
        <Radio value="1" label="Uno" />
        <Radio value="2" label="Dos" />
      </RadioGroup>
    );

    expect(group).toHaveAttribute('aria-orientation', 'horizontal');
    const itemsWrapper = group.querySelector('.flex-row');
    expect(itemsWrapper).toBeInTheDocument();
  });

  it('soporta forwardRef en RadioGroup y Radio', () => {
    const groupRef = React.createRef<HTMLDivElement>();
    const radioRef = React.createRef<HTMLInputElement>();

    render(
      <RadioGroup ref={groupRef} label="Refs">
        <Radio ref={radioRef} value="x" label="Opción X" />
      </RadioGroup>
    );

    expect(groupRef.current).toBeInstanceOf(HTMLDivElement);
    expect(radioRef.current).toBeInstanceOf(HTMLInputElement);
    expect(radioRef.current?.type).toBe('radio');
  });
});
