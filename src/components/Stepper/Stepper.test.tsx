/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Stepper, type StepItem } from './index';

const BASE_STEPS: StepItem[] = [
  { title: 'Datos personales', description: 'Nombre y email' },
  { title: 'Selección de plan', description: 'Elige tu membresía' },
  { title: 'Confirmación', description: 'Revisa y confirma' }
];

describe('Stepper', () => {
  it('renderiza una lista ordenada <ol>/<li> con aria-current="step" solo en el paso actual', () => {
    render(<Stepper steps={BASE_STEPS} currentStep={1} />);

    const list = screen.getByRole('list');
    expect(list.tagName).toBe('OL');

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(3);
    expect(items[0]).not.toHaveAttribute('aria-current');
    expect(items[1]).toHaveAttribute('aria-current', 'step');
    expect(items[2]).not.toHaveAttribute('aria-current');

    // Sin onStepClick no renderiza botones
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('invoca onStepClick vía <button type="button"> al hacer click en un paso', () => {
    const onStepClick = vi.fn();
    render(<Stepper steps={BASE_STEPS} currentStep={1} onStepClick={onStepClick} />);

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(3);
    buttons.forEach((btn) => {
      expect(btn).toHaveAttribute('type', 'button');
    });

    fireEvent.click(buttons[0]);
    expect(onStepClick).toHaveBeenCalledWith(0);

    fireEvent.click(buttons[2]);
    expect(onStepClick).toHaveBeenCalledWith(2);
  });

  it('renderiza la línea conectora en orientation="vertical" con progreso según estado', () => {
    const { container } = render(
      <Stepper steps={BASE_STEPS} currentStep={1} orientation="vertical" />
    );

    const list = screen.getByRole('list');
    expect(list.className).toContain('flex-col');

    const items = screen.getAllByRole('listitem');
    // Los dos primeros pasos tienen barra conectora vertical; el último no
    const firstConnector = items[0].querySelector('div[aria-hidden="true"].w-0\\.5');
    const secondConnector = items[1].querySelector('div[aria-hidden="true"].w-0\\.5');
    const lastConnector = items[2].querySelector('div[aria-hidden="true"].w-0\\.5');

    expect(firstConnector).toBeInTheDocument();
    expect(firstConnector?.firstElementChild).toHaveStyle({ height: '100%' });

    expect(secondConnector).toBeInTheDocument();
    expect(secondConnector?.firstElementChild).toHaveStyle({ height: '0%' });

    expect(lastConnector).toBeNull();
    expect(container.querySelectorAll('div[aria-hidden="true"].w-0\\.5')).toHaveLength(2);
  });

  it('bloquea el click en pasos disabled y soporta forwardRef', () => {
    const ref = React.createRef<HTMLOListElement>();
    const onStepClick = vi.fn();
    const steps: StepItem[] = [
      { title: 'Paso 1' },
      { title: 'Paso 2', status: 'error' },
      { title: 'Paso 3', disabled: true }
    ];

    render(<Stepper ref={ref} steps={steps} currentStep={0} onStepClick={onStepClick} />);

    expect(ref.current).toBeInstanceOf(HTMLOListElement);

    const disabledBtn = screen.getByRole('button', { name: /Paso 3/i });
    expect(disabledBtn).toBeDisabled();
    expect(disabledBtn).toHaveAttribute('aria-disabled', 'true');

    fireEvent.click(disabledBtn);
    expect(onStepClick).not.toHaveBeenCalled();
  });
});
