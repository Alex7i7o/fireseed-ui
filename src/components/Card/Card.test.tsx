/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './Card';

describe('Card Component', () => {
  it('compone correctamente los 6 subcomponentes', () => {
    render(
      <Card data-testid="card-root">
        <CardHeader data-testid="card-header">
          <CardTitle>Plan Profesional</CardTitle>
          <CardDescription>Incluye soporte dedicado y analíticas.</CardDescription>
        </CardHeader>
        <CardContent data-testid="card-content">
          <p>Contenido principal de la tarjeta</p>
        </CardContent>
        <CardFooter data-testid="card-footer">
          <button type="button">Contratar</button>
        </CardFooter>
      </Card>
    );

    expect(screen.getByTestId('card-root')).toBeInTheDocument();
    expect(screen.getByTestId('card-header')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Plan Profesional' })).toBeInTheDocument();
    expect(screen.getByText('Incluye soporte dedicado y analíticas.')).toBeInTheDocument();
    expect(screen.getByTestId('card-content')).toHaveTextContent('Contenido principal de la tarjeta');
    expect(screen.getByTestId('card-footer')).toContainElement(
      screen.getByRole('button', { name: 'Contratar' })
    );
  });

  it('permite cambiar el elemento semántico de CardTitle con as="h2"', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle as="h2">Título Nivel 2</CardTitle>
        </CardHeader>
      </Card>
    );

    const heading = screen.getByRole('heading', { level: 2, name: 'Título Nivel 2' });
    expect(heading.tagName).toBe('H2');
  });

  it('aplica overflow-hidden en variantes estándar pero NO en variant="glow"', () => {
    const { rerender } = render(
      <Card data-testid="card" variant="default">
        Estándar
      </Card>
    );

    expect(screen.getByTestId('card')).toHaveClass('overflow-hidden');

    rerender(
      <Card data-testid="card" variant="glow">
        Resplandor
      </Card>
    );

    const glowCard = screen.getByTestId('card');
    expect(glowCard).toHaveClass('glow-md');
    expect(glowCard).not.toHaveClass('overflow-hidden');
  });

  it('soporta forwardRef en Card y sus subcomponentes', () => {
    const cardRef = React.createRef<HTMLDivElement>();
    const headerRef = React.createRef<HTMLDivElement>();
    const titleRef = React.createRef<HTMLHeadingElement>();
    const descRef = React.createRef<HTMLParagraphElement>();
    const contentRef = React.createRef<HTMLDivElement>();
    const footerRef = React.createRef<HTMLDivElement>();

    render(
      <Card ref={cardRef}>
        <CardHeader ref={headerRef}>
          <CardTitle ref={titleRef}>Ref Title</CardTitle>
          <CardDescription ref={descRef}>Ref Desc</CardDescription>
        </CardHeader>
        <CardContent ref={contentRef}>Ref Body</CardContent>
        <CardFooter ref={footerRef}>Ref Footer</CardFooter>
      </Card>
    );

    expect(cardRef.current).toBeInstanceOf(HTMLDivElement);
    expect(headerRef.current).toBeInstanceOf(HTMLDivElement);
    expect(titleRef.current).toBeInstanceOf(HTMLHeadingElement);
    expect(descRef.current).toBeInstanceOf(HTMLParagraphElement);
    expect(contentRef.current).toBeInstanceOf(HTMLDivElement);
    expect(footerRef.current).toBeInstanceOf(HTMLDivElement);
  });
});
