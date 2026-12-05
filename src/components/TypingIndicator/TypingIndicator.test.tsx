/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { TypingIndicator } from './TypingIndicator';

describe('TypingIndicator Component', () => {
  it('renderiza role="status", aria-live="polite" y label visible por defecto', () => {
    render(<TypingIndicator />);

    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('aria-live', 'polite');
    expect(status).toHaveTextContent('Escribiendo...');
    expect(status.querySelector('.sr-only')).not.toBeInTheDocument();
  });

  it('muestra fallback sr-only cuando label=""', () => {
    render(<TypingIndicator label="" srLabel="El agente está redactando una respuesta" />);

    const status = screen.getByRole('status');
    const srOnly = status.querySelector('.sr-only');
    expect(srOnly).toBeInTheDocument();
    expect(srOnly).toHaveTextContent('El agente está redactando una respuesta');
  });

  it.each([
    ['accent', 'bg-accent'],
    ['muted', 'bg-muted'],
    ['success', 'bg-success'],
    ['primary', 'bg-accent'],
    ['gold', 'bg-accent'],
    ['periwinkle', 'bg-muted'],
    ['emerald', 'bg-success'],
  ] as const)(
    'aplica el color correcto "%s" -> "%s" (incluyendo aliases retrocompatibles)',
    (variant, expectedClass) => {
      render(<TypingIndicator variant={variant} label={`Variante ${variant}`} />);

      const status = screen.getByRole('status');
      const dots = status.querySelectorAll('span.rounded-full');
      expect(dots).toHaveLength(3);
      dots.forEach((dot) => {
        expect(dot).toHaveClass(expectedClass);
      });
    }
  );

  it('soporta forwardRef apuntando al contenedor raíz', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<TypingIndicator ref={ref} label="Pensando..." />);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute('role', 'status');
  });
});
