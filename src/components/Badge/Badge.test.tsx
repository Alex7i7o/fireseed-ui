/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Badge, type BadgeVariant, type BadgeSize } from './Badge';

describe('Badge Component', () => {
  it('renderiza contenido dentro de un <span> semántico con valores por defecto', () => {
    render(<Badge>Nuevo</Badge>);
    const badge = screen.getByText('Nuevo');
    expect(badge).toBeInTheDocument();
    expect(badge.tagName).toBe('SPAN');
    expect(badge.className).toContain('bg-accent');
    expect(badge.className).toContain('px-2.5');
  });

  it.each<[BadgeVariant, string]>([
    ['solid', 'bg-accent'],
    ['secondary', 'bg-secondary'],
    ['outline', 'bg-transparent'],
    ['success', 'text-success'],
    ['warning', 'text-warning'],
    ['error', 'text-destructive'],
    ['glow', 'glow-md']
  ])('aplica las clases correspondientes a la variante %s', (variant, expectedClass) => {
    render(<Badge variant={variant}>Estado</Badge>);
    const badge = screen.getByText('Estado');
    expect(badge.className).toContain(expectedClass);
  });

  it.each<[BadgeSize, string]>([
    ['sm', 'text-[10px]'],
    ['md', 'text-xs'],
    ['lg', 'text-sm']
  ])('aplica el tamaño %s correctamente', (size, expectedClass) => {
    render(<Badge size={size}>Tamaño</Badge>);
    const badge = screen.getByText('Tamaño');
    expect(badge.className).toContain(expectedClass);
  });

  it('renderiza indicador dot decorativo (aria-hidden) solo cuando dot=true', () => {
    const { rerender } = render(<Badge variant="success">Sin punto</Badge>);
    const badgeWithoutDot = screen.getByText('Sin punto');
    expect(badgeWithoutDot.querySelector('[aria-hidden="true"]')).toBeNull();

    rerender(
      <Badge variant="success" dot>
        Activo
      </Badge>
    );
    const badgeWithDot = screen.getByText('Activo');
    const dot = badgeWithDot.querySelector('[aria-hidden="true"]');
    expect(dot).toBeInTheDocument();
    expect(dot?.className).toContain('bg-success');
    expect(dot?.className).toContain('rounded-full');
  });

  it('soporta forwardRef apuntando al elemento HTMLSpanElement', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<Badge ref={ref}>Con Ref</Badge>);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
    expect(ref.current?.textContent).toBe('Con Ref');
  });

  it('no aplica animaciones falsas de whileHover ni transforma el elemento en hover', () => {
    render(<Badge data-testid="badge">Estático</Badge>);
    const badge = screen.getByTestId('badge');

    expect(badge.tagName).toBe('SPAN');
    expect(badge).not.toHaveAttribute('whilehover');
    expect(badge).not.toHaveAttribute('whileHover');
    expect(badge.style.transform).toBe('');

    fireEvent.mouseEnter(badge);
    expect(badge.style.transform).toBe('');
    fireEvent.mouseLeave(badge);
    expect(badge.style.transform).toBe('');
  });
});
