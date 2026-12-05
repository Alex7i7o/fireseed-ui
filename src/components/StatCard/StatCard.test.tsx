/* Developed by FireSeed - Fueling Innovation */
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { StatCard } from './StatCard';
import { PrivacySpoiler } from '../PrivacySpoiler';

describe('StatCard Component', () => {
  it('compone Card y Badge, renderiza title en <h3> y value en <p>', () => {
    const { container } = render(
      <StatCard
        title="Ingresos mensuales"
        value="$ 1.450.000"
        change="+18.4%"
        trend="up"
        changePeriod="vs mes anterior"
      />
    );

    // Card raíz con estilos base de Card
    const cardRoot = container.firstElementChild;
    expect(cardRoot).toHaveClass('rounded-2xl', 'border');

    // title en <h3>
    const heading = screen.getByRole('heading', { level: 3, name: 'Ingresos mensuales' });
    expect(heading.tagName).toBe('H3');

    // value en <p>
    const valueEl = screen.getByText('$ 1.450.000');
    expect(valueEl.tagName).toBe('P');

    // Badge de tendencia positiva con texto accesible
    const changeText = screen.getByText('+18.4%');
    const badge = changeText.closest('span.inline-flex');
    expect(badge).not.toBeNull();
    expect(badge).toHaveClass('bg-success/15', 'text-success');
    expect(screen.getByText('Tendencia positiva:')).toBeInTheDocument();
    expect(screen.getByText('vs mes anterior')).toBeInTheDocument();
  });

  it('acepta ReactNode en value como <span> personalizado y PrivacySpoiler', () => {
    const { rerender } = render(
      <StatCard
        title="Alumnas activas"
        value={
          <span data-testid="custom-metric">
            142 <small>socias</small>
          </span>
        }
      />
    );

    const customValue = screen.getByTestId('custom-metric');
    expect(customValue.closest('p')).not.toBeNull();
    expect(customValue).toHaveTextContent('142 socias');

    rerender(
      <StatCard
        title="Facturación protegida"
        value={
          <PrivacySpoiler ariaLabel="Revelar facturación">$ 2.380.000</PrivacySpoiler>
        }
      />
    );

    const spoilerTrigger = screen.getByRole('button', { name: 'Revelar facturación' });
    expect(spoilerTrigger.closest('p')).not.toBeNull();
    expect(spoilerTrigger).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(spoilerTrigger);
    expect(spoilerTrigger).toHaveAttribute('aria-pressed', 'true');
  });

  it('renderiza placeholders de Skeleton y aria-busy="true" cuando isLoading=true', () => {
    const { container } = render(
      <StatCard
        title="Turnos hoy"
        value={32}
        change="+4%"
        trend="down"
        isLoading
      />
    );

    const cardRoot = container.firstElementChild;
    expect(cardRoot).toHaveAttribute('aria-busy', 'true');
    expect(cardRoot).toHaveClass('rounded-2xl', 'border');

    const skeletons = container.querySelectorAll('.animate-pulse');
    expect(skeletons.length).toBeGreaterThanOrEqual(4);
    skeletons.forEach((skeleton) => {
      expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    });

    expect(screen.queryByRole('heading', { level: 3 })).not.toBeInTheDocument();
    expect(screen.queryByText('Turnos hoy')).not.toBeInTheDocument();
    expect(screen.queryByText('32')).not.toBeInTheDocument();
    expect(screen.queryByText('+4%')).not.toBeInTheDocument();
  });
});
