/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Skeleton, type SkeletonVariant } from './Skeleton';

describe('Skeleton Component', () => {
  it.each<[SkeletonVariant, string]>([
    ['text', 'h-4'],
    ['circular', 'rounded-full'],
    ['rounded', 'rounded-xl'],
    ['card', 'h-48']
  ])('aplica las clases correctas para la variante %s', (variant, expectedClass) => {
    render(<Skeleton data-testid="skeleton" variant={variant} />);
    const el = screen.getByTestId('skeleton');
    expect(el.className).toContain(expectedClass);
  });

  it('mergea width y height con la prop style existente', () => {
    render(
      <Skeleton
        data-testid="skeleton"
        width={180}
        height="2.5rem"
        style={{ opacity: 0.75, marginTop: '8px' }}
      />
    );

    const el = screen.getByTestId('skeleton');
    expect(el.style.width).toBe('180px');
    expect(el.style.height).toBe('2.5rem');
    expect(el.style.opacity).toBe('0.75');
    expect(el.style.marginTop).toBe('8px');
  });

  it('establece aria-hidden="true" por defecto', () => {
    render(<Skeleton data-testid="skeleton" />);
    const el = screen.getByTestId('skeleton');
    expect(el).toHaveAttribute('aria-hidden', 'true');
  });

  it('soporta forwardRef apuntando al HTMLDivElement', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Skeleton ref={ref} variant="circular" width={40} height={40} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.style.width).toBe('40px');
    expect(ref.current?.style.height).toBe('40px');
  });
});
