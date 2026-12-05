/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { Tooltip } from './Tooltip';

describe('Tooltip Component', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('muestra el tooltip con hover tras el delay y enlaza role="tooltip" con aria-describedby', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });

    render(
      <Tooltip content="Información adicional" delay={200} data-testid="tooltip-wrapper">
        <button type="button">Ayuda</button>
      </Tooltip>
    );

    const wrapper = screen.getByTestId('tooltip-wrapper');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    expect(wrapper).not.toHaveAttribute('aria-describedby');

    fireEvent.mouseEnter(wrapper);

    // Antes del delay no debe mostrarse
    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    // Tras cumplirse el delay aparece con role="tooltip" y aria-describedby
    act(() => {
      vi.advanceTimersByTime(50);
    });
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveTextContent('Información adicional');
    expect(tooltip.id).toBeTruthy();
    expect(wrapper).toHaveAttribute('aria-describedby', tooltip.id);
  });

  it('muestra el tooltip con focus tras el delay y lo oculta al perder foco (blur)', async () => {
    render(
      <Tooltip content="Atajo: Ctrl+K" delay={30} data-testid="tooltip-wrapper">
        <button type="button">Buscar</button>
      </Tooltip>
    );

    const wrapper = screen.getByTestId('tooltip-wrapper');
    const button = screen.getByRole('button', { name: 'Buscar' });

    fireEvent.focus(button);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    const tooltip = await screen.findByRole('tooltip');
    expect(tooltip).toHaveTextContent('Atajo: Ctrl+K');
    expect(wrapper).toHaveAttribute('aria-describedby', tooltip.id);

    fireEvent.blur(button);
    expect(wrapper).not.toHaveAttribute('aria-describedby');
    await waitFor(() => {
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });
  });

  it('cierra el tooltip al presionar la tecla Escape (WCAG 1.4.13)', async () => {
    render(
      <Tooltip content="Detalle sensible" delay={0} data-testid="tooltip-wrapper">
        <button type="button">Ver</button>
      </Tooltip>
    );

    const wrapper = screen.getByTestId('tooltip-wrapper');
    fireEvent.mouseEnter(wrapper);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(wrapper).not.toHaveAttribute('aria-describedby');
    await waitFor(() => {
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });
  });

  it('cierra inmediatamente el tooltip y cancela timers si disabled pasa a true', async () => {
    const { rerender } = render(
      <Tooltip content="Tooltip activo" delay={0} disabled={false} data-testid="tooltip-wrapper">
        <button type="button">Acción</button>
      </Tooltip>
    );

    const wrapper = screen.getByTestId('tooltip-wrapper');
    fireEvent.mouseEnter(wrapper);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    rerender(
      <Tooltip content="Tooltip activo" delay={0} disabled={true} data-testid="tooltip-wrapper">
        <button type="button">Acción</button>
      </Tooltip>
    );

    expect(wrapper).not.toHaveAttribute('aria-describedby');
    await waitFor(() => {
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    // Intentar reabrir estando disabled no muestra nada
    fireEvent.mouseEnter(wrapper);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('soporta forwardRef apuntando al contenedor HTMLDivElement', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Tooltip ref={ref} content="Ref tooltip">
        <span>Trigger</span>
      </Tooltip>
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
