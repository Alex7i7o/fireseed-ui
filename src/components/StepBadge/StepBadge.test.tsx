/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { StepBadge, type StepBadgeVariant, type StepBadgeSize } from './StepBadge';

describe('StepBadge Component', () => {
  it('renderiza el número o contenido del paso con estilos por defecto', () => {
    render(<StepBadge>1</StepBadge>);
    const badge = screen.getByText('1');

    expect(badge).toBeInTheDocument();
    expect(badge.className).toContain('rounded-full');
    expect(badge.className).toContain('bg-accent');
    expect(badge.className).toContain('h-6');
    expect(badge.className).toContain('w-6');
  });

  it.each<[StepBadgeVariant, string]>([
    ['solid', 'bg-accent'],
    ['glow', 'shadow-glow'],
    ['inset', 'bg-surface-sunken'],
    ['outline', 'bg-transparent']
  ])('aplica correctamente la variante %s', (variant, expectedClass) => {
    render(<StepBadge variant={variant}>2</StepBadge>);
    const badge = screen.getByText('2');
    expect(badge.className).toContain(expectedClass);
  });

  it.each<[StepBadgeSize, string[]]>([
    ['sm', ['h-5', 'w-5', 'text-[10px]']],
    ['md', ['h-6', 'w-6', 'text-xs']],
    ['lg', ['h-8', 'w-8', 'text-sm']]
  ])('aplica las dimensiones reales para el tamaño %s', (size, expectedClasses) => {
    render(<StepBadge size={size}>3</StepBadge>);
    const badge = screen.getByText('3');
    for (const cls of expectedClasses) {
      expect(badge.className).toContain(cls);
    }
  });

  it('soporta forwardRef apuntando al HTMLDivElement y mergea className', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <StepBadge ref={ref} className="custom-step">
        04
      </StepBadge>
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.textContent).toBe('04');
    expect(ref.current?.className).toContain('custom-step');
  });
});
