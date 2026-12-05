/* Developed by FireSeed - Fueling Innovation */
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Tabs, type TabItem } from './Tabs';

const TAB_ITEMS: TabItem[] = [
  { id: 'general', label: 'General' },
  { id: 'agenda', label: 'Agenda', badge: 4 },
  { id: 'bloqueada', label: 'Bloqueada', disabled: true },
  { id: 'pagos', label: 'Pagos', badge: 'Nuevo' }
];

describe('Tabs Component', () => {
  it('cambia de tab por click, renderiza badges y usa type="button" en todos los tabs', () => {
    const handleChange = vi.fn();
    render(<Tabs items={TAB_ITEMS} activeId="general" onChange={handleChange} />);

    expect(screen.getByRole('tablist')).toBeInTheDocument();
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(4);

    tabs.forEach((tab) => {
      expect(tab).toHaveAttribute('type', 'button');
    });

    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(screen.getByText('Nuevo')).toBeInTheDocument();

    fireEvent.click(tabs[1]);
    expect(handleChange).toHaveBeenCalledWith('agenda');
  });

  it('navega por teclado con ArrowRight, ArrowLeft, Home y End saltando tabs disabled', () => {
    const handleChange = vi.fn();
    render(<Tabs items={TAB_ITEMS} activeId="agenda" onChange={handleChange} />);

    const tabs = screen.getAllByRole('tab');

    // Desde 'agenda' (idx 1), ArrowRight debe saltar 'bloqueada' (idx 2) e ir a 'pagos' (idx 3)
    fireEvent.keyDown(tabs[1], { key: 'ArrowRight' });
    expect(handleChange).toHaveBeenLastCalledWith('pagos');
    expect(document.activeElement).toBe(tabs[3]);

    // Desde 'pagos' (idx 3), ArrowLeft debe saltar 'bloqueada' y volver a 'agenda' (idx 1)
    fireEvent.keyDown(tabs[3], { key: 'ArrowLeft' });
    expect(handleChange).toHaveBeenLastCalledWith('agenda');
    expect(document.activeElement).toBe(tabs[1]);

    // Home salta al primer tab habilitado ('general')
    fireEvent.keyDown(tabs[1], { key: 'Home' });
    expect(handleChange).toHaveBeenLastCalledWith('general');
    expect(document.activeElement).toBe(tabs[0]);

    // End salta al último tab habilitado ('pagos')
    fireEvent.keyDown(tabs[0], { key: 'End' });
    expect(handleChange).toHaveBeenLastCalledWith('pagos');
    expect(document.activeElement).toBe(tabs[3]);
  });

  it('ignora clicks en tabs con disabled=true', () => {
    const handleChange = vi.fn();
    render(<Tabs items={TAB_ITEMS} activeId="general" onChange={handleChange} />);

    const disabledTab = screen.getByRole('tab', { name: 'Bloqueada' });
    expect(disabledTab).toBeDisabled();
    expect(disabledTab).toHaveAttribute('tabindex', '-1');

    fireEvent.click(disabledTab);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('aísla correctamente dos instancias simultáneas con layoutId e IDs independientes', () => {
    const onChangeA = vi.fn();
    const onChangeB = vi.fn();
    const sharedItems: TabItem[] = [
      { id: 'overview', label: 'Resumen' },
      { id: 'details', label: 'Detalles' }
    ];

    render(
      <div>
        <Tabs
          aria-label="Tabs superiores"
          items={sharedItems}
          activeId="overview"
          onChange={onChangeA}
        />
        <Tabs
          aria-label="Tabs inferiores"
          items={sharedItems}
          activeId="details"
          onChange={onChangeB}
        />
      </div>
    );

    const tablists = screen.getAllByRole('tablist');
    expect(tablists).toHaveLength(2);

    const tabsA = tablists[0].querySelectorAll<HTMLButtonElement>('[role="tab"]');
    const tabsB = tablists[1].querySelectorAll<HTMLButtonElement>('[role="tab"]');

    // IDs y aria-controls completamente independientes aunque compartan los mismos item.id
    expect(tabsA[0].id).not.toBe(tabsB[0].id);
    expect(tabsA[0].getAttribute('aria-controls')).not.toBe(
      tabsB[0].getAttribute('aria-controls')
    );

    // Cada instancia mantiene su propio indicador activo independiente (bg-accent pill)
    expect(tabsA[0].querySelector('.bg-accent')).toBeInTheDocument();
    expect(tabsA[1].querySelector('.bg-accent')).not.toBeInTheDocument();
    expect(tabsB[0].querySelector('.bg-accent')).not.toBeInTheDocument();
    expect(tabsB[1].querySelector('.bg-accent')).toBeInTheDocument();

    fireEvent.click(tabsA[1]);
    expect(onChangeA).toHaveBeenCalledWith('details');
    expect(onChangeB).not.toHaveBeenCalled();
  });
});
