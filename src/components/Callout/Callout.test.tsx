/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Callout } from './Callout';

describe('Callout Component', () => {
  it.each([
    ['info', 'bg-muted/10', 'note'],
    ['success', 'bg-success/10', 'note'],
    ['warning', 'bg-warning/10', 'alert'],
    ['error', 'bg-destructive/10', 'alert'],
  ] as const)(
    'renderiza variante "%s" con clase "%s" y role="%s"',
    (variant, expectedClass, expectedRole) => {
      render(
        <Callout variant={variant} title={`Título ${variant}`}>
          Mensaje de {variant}
        </Callout>
      );

      const callout = screen.getByRole(expectedRole);
      expect(callout).toHaveClass(expectedClass);
      expect(screen.getByText(`Título ${variant}`)).toBeInTheDocument();
      expect(screen.getByText(`Mensaje de ${variant}`)).toBeInTheDocument();
    }
  );

  it('oculta el ícono por defecto cuando se pasa icon={null}', () => {
    const { container, rerender } = render(
      <Callout variant="info" title="Con ícono">
        Tiene ícono por defecto
      </Callout>
    );

    expect(container.querySelector('svg')).toBeInTheDocument();

    rerender(
      <Callout variant="info" title="Sin ícono" icon={null}>
        Sin ícono visible
      </Callout>
    );

    expect(container.querySelector('svg')).not.toBeInTheDocument();
    expect(screen.getByText('Sin ícono visible')).toBeInTheDocument();
  });

  it('permite personalizar el encabezado semántico con headingAs', () => {
    const { rerender } = render(
      <Callout title="Aviso H3" headingAs="h3">
        Detalle
      </Callout>
    );

    expect(screen.getByRole('heading', { level: 3, name: 'Aviso H3' }).tagName).toBe('H3');

    rerender(
      <Callout title="Aviso P" headingAs="p">
        Detalle
      </Callout>
    );

    const paragraphTitle = screen.getByText('Aviso P');
    expect(paragraphTitle.tagName).toBe('P');
  });

  it('soporta forwardRef apuntando al contenedor raíz', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Callout ref={ref} variant="success">
        Operación completada
      </Callout>
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute('role', 'note');
  });
});
