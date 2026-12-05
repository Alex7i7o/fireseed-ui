/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Separator } from './Separator';

describe('Separator Component', () => {
  it('renderiza role="separator" y aria-orientation por defecto (horizontal) y en vertical', () => {
    const { rerender } = render(<Separator />);

    const horizontal = screen.getByRole('separator');
    expect(horizontal).toHaveAttribute('aria-orientation', 'horizontal');
    expect(horizontal).not.toHaveAttribute('aria-hidden');

    rerender(<Separator orientation="vertical" />);
    const vertical = screen.getByRole('separator');
    expect(vertical).toHaveAttribute('aria-orientation', 'vertical');
    expect(vertical.className).toContain('w-px');
  });

  it('aplica role="none" y aria-hidden="true" cuando decorative=true', () => {
    render(<Separator decorative data-testid="decor-sep" />);

    const sep = screen.getByTestId('decor-sep');
    expect(sep).toHaveAttribute('role', 'none');
    expect(sep).toHaveAttribute('aria-hidden', 'true');
    expect(sep).not.toHaveAttribute('aria-orientation');
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
  });

  it('renderiza un label central flanqueado por dos líneas decorativas', () => {
    render(<Separator label="O continuar con" />);

    const sep = screen.getByRole('separator');
    expect(sep).toHaveAttribute('aria-orientation', 'horizontal');
    expect(screen.getByText('O continuar con')).toBeInTheDocument();

    const decorativeLines = sep.querySelectorAll('[aria-hidden="true"]');
    expect(decorativeLines).toHaveLength(2);
  });

  it('soporta forwardRef en variantes horizontal, vertical y con label', () => {
    const refH = React.createRef<HTMLDivElement>();
    const refV = React.createRef<HTMLDivElement>();
    const refL = React.createRef<HTMLDivElement>();

    render(
      <>
        <Separator ref={refH} />
        <Separator ref={refV} orientation="vertical" />
        <Separator ref={refL} label="Sección" />
      </>
    );

    expect(refH.current).toBeInstanceOf(HTMLDivElement);
    expect(refV.current).toBeInstanceOf(HTMLDivElement);
    expect(refL.current).toBeInstanceOf(HTMLDivElement);
  });
});
