/* Developed by FireSeed - Fueling Innovation */
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Accordion, type AccordionItem } from './Accordion';

const ITEMS: AccordionItem[] = [
  { id: 'faq-1', title: '¿Cómo reservo un turno?', content: 'Desde el calendario semanal.' },
  { id: 'faq-2', title: 'Política de cancelación', content: 'Hasta 12 horas antes sin cargo.' },
  { id: 'faq-3', title: 'Opción no disponible', content: 'Contenido bloqueado.', disabled: true },
  { id: 'faq-4', title: 'Medios de pago', content: 'Transferencia y tarjetas.' }
];

describe('Accordion Component', () => {
  it('colapsa el ítem anterior cuando allowMultiple=false (comportamiento por defecto)', async () => {
    render(<Accordion items={ITEMS} />);

    const trigger1 = screen.getByRole('button', { name: '¿Cómo reservo un turno?' });
    const trigger2 = screen.getByRole('button', { name: 'Política de cancelación' });

    expect(trigger1).toHaveAttribute('aria-expanded', 'false');
    expect(trigger2).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger1);
    expect(trigger1).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Desde el calendario semanal.')).toBeInTheDocument();

    fireEvent.click(trigger2);
    expect(trigger1).toHaveAttribute('aria-expanded', 'false');
    expect(trigger2).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Hasta 12 horas antes sin cargo.')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByText('Desde el calendario semanal.')).not.toBeInTheDocument();
    });
  });

  it('permite mantener múltiples ítems abiertos simultáneamente cuando allowMultiple=true', () => {
    render(<Accordion items={ITEMS} allowMultiple />);

    const trigger1 = screen.getByRole('button', { name: '¿Cómo reservo un turno?' });
    const trigger2 = screen.getByRole('button', { name: 'Política de cancelación' });

    fireEvent.click(trigger1);
    fireEvent.click(trigger2);

    expect(trigger1).toHaveAttribute('aria-expanded', 'true');
    expect(trigger2).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Desde el calendario semanal.')).toBeInTheDocument();
    expect(screen.getByText('Hasta 12 horas antes sin cargo.')).toBeInTheDocument();
    expect(screen.getAllByRole('region')).toHaveLength(2);
  });

  it('soporta modo controlado con expandedIds y onChange', () => {
    const handleChange = vi.fn();
    const { rerender } = render(
      <Accordion
        items={ITEMS}
        allowMultiple
        expandedIds={['faq-1']}
        onChange={handleChange}
      />
    );

    const trigger1 = screen.getByRole('button', { name: '¿Cómo reservo un turno?' });
    const trigger2 = screen.getByRole('button', { name: 'Política de cancelación' });

    expect(trigger1).toHaveAttribute('aria-expanded', 'true');
    expect(trigger2).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger2);
    expect(handleChange).toHaveBeenCalledWith(['faq-1', 'faq-2']);
    // Al ser controlado, no cambia hasta recibir la nueva prop
    expect(trigger2).toHaveAttribute('aria-expanded', 'false');

    rerender(
      <Accordion
        items={ITEMS}
        allowMultiple
        expandedIds={['faq-1', 'faq-2']}
        onChange={handleChange}
      />
    );

    expect(trigger2).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Hasta 12 horas antes sin cargo.')).toBeInTheDocument();
  });

  it('vincula aria-expanded, aria-controls y role="region" con aria-labelledby', () => {
    render(<Accordion items={ITEMS} defaultExpandedIds={['faq-1']} />);

    const trigger1 = screen.getByRole('button', { name: '¿Cómo reservo un turno?' });
    const region = screen.getByRole('region', { name: '¿Cómo reservo un turno?' });

    expect(trigger1).toHaveAttribute('aria-expanded', 'true');
    expect(trigger1.getAttribute('aria-controls')).toBe(region.id);
    expect(region.getAttribute('aria-labelledby')).toBe(trigger1.id);
  });

  it('navega con ArrowDown y ArrowUp saltando ítems disabled e ignora clicks en disabled', () => {
    const handleChange = vi.fn();
    render(<Accordion items={ITEMS} onChange={handleChange} />);

    const trigger1 = screen.getByRole('button', { name: '¿Cómo reservo un turno?' });
    const trigger2 = screen.getByRole('button', { name: 'Política de cancelación' });
    const disabledTrigger = screen.getByRole('button', { name: 'Opción no disponible' });
    const trigger4 = screen.getByRole('button', { name: 'Medios de pago' });

    expect(disabledTrigger).toBeDisabled();
    fireEvent.click(disabledTrigger);
    expect(handleChange).not.toHaveBeenCalled();
    expect(disabledTrigger).toHaveAttribute('aria-expanded', 'false');

    trigger1.focus();
    fireEvent.keyDown(trigger1, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(trigger2);

    // ArrowDown desde trigger2 debe saltar disabledTrigger (faq-3) e ir a trigger4 (faq-4)
    fireEvent.keyDown(trigger2, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(trigger4);

    // ArrowUp desde trigger4 vuelve a trigger2 saltando el ítem deshabilitado
    fireEvent.keyDown(trigger4, { key: 'ArrowUp' });
    expect(document.activeElement).toBe(trigger2);
  });
});
