/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { AnimateIn } from './AnimateIn';

describe('AnimateIn Component', () => {
  it('renderiza variant="bare" sin clases de tarjeta ni padding', () => {
    render(
      <AnimateIn variant="bare" data-testid="bare-box" className="custom-wrapper">
        <span>Contenido limpio</span>
      </AnimateIn>
    );

    const el = screen.getByTestId('bare-box');
    expect(el).toHaveTextContent('Contenido limpio');
    expect(el).toHaveClass('custom-wrapper');
    expect(el).not.toHaveClass('bg-card');
    expect(el).not.toHaveClass('p-6');
    expect(el).not.toHaveClass('rounded-2xl');
    expect(el).not.toHaveClass('border');
  });

  it('renderiza variant="solid" con estilos de tarjeta y tamaño', () => {
    render(
      <AnimateIn variant="solid" size="md" data-testid="solid-box">
        <span>Tarjeta animada</span>
      </AnimateIn>
    );

    const el = screen.getByTestId('solid-box');
    expect(el).toHaveClass('bg-card');
    expect(el).toHaveClass('border');
    expect(el).toHaveClass('rounded-2xl');
    expect(el).toHaveClass('p-6');
  });

  it.each(['up', 'down', 'left', 'right', 'none'] as const)(
    'acepta direction="%s" y renderiza correctamente sus hijos',
    (direction) => {
      render(
        <AnimateIn direction={direction} data-testid={`dir-${direction}`}>
          Dirección {direction}
        </AnimateIn>
      );

      expect(screen.getByTestId(`dir-${direction}`)).toHaveTextContent(`Dirección ${direction}`);
    }
  );

  it('remonta el nodo animado cuando cambia triggerKey', () => {
    const { rerender } = render(
      <AnimateIn triggerKey="step-1" data-testid="trigger-box">
        Paso 1
      </AnimateIn>
    );

    const firstNode = screen.getByTestId('trigger-box');
    expect(firstNode).toHaveTextContent('Paso 1');

    rerender(
      <AnimateIn triggerKey="step-2" data-testid="trigger-box">
        Paso 2
      </AnimateIn>
    );

    const secondNode = screen.getByTestId('trigger-box');
    expect(secondNode).toHaveTextContent('Paso 2');
    expect(secondNode).not.toBe(firstNode);
  });

  it('soporta forwardRef hacia el contenedor div', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<AnimateIn ref={ref}>Con ref</AnimateIn>);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveTextContent('Con ref');
  });
});
