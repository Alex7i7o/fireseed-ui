/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Calendar, type DateRange } from './index';

describe('Calendar', () => {
  it('selecciona fecha en modo single y marca aria-selected en la celda', () => {
    const onSelect = vi.fn();
    const initialMonth = new Date(2026, 4, 1); // Mayo 2026
    const { container, rerender } = render(
      <Calendar mode="single" initialMonth={initialMonth} onSelect={onSelect} />
    );

    const day15 = container.querySelector<HTMLButtonElement>('button[data-date="2026-5-15"]');
    expect(day15).toBeInTheDocument();
    fireEvent.click(day15!);

    expect(onSelect).toHaveBeenCalledTimes(1);
    const selected = onSelect.mock.calls[0][0] as Date;
    expect(selected.getFullYear()).toBe(2026);
    expect(selected.getMonth()).toBe(4);
    expect(selected.getDate()).toBe(15);
    expect(selected.getHours()).toBe(0);

    rerender(
      <Calendar mode="single" initialMonth={initialMonth} selected={selected} onSelect={onSelect} />
    );
    const selectedCell = container
      .querySelector('button[data-date="2026-5-15"]')
      ?.closest('[role="gridcell"]');
    expect(selectedCell).toHaveAttribute('aria-selected', 'true');
  });

  it('soporta modo range normalizando fechas con hora e invirtiendo si end < start', () => {
    const onSelectRange = vi.fn();
    const initialMonth = new Date(2026, 4, 1);

    // 1) Sin rango previo -> establece start y end: null
    const { container, rerender } = render(
      <Calendar
        mode="range"
        initialMonth={initialMonth}
        selectedRange={{}}
        onSelectRange={onSelectRange}
      />
    );

    fireEvent.click(container.querySelector('button[data-date="2026-5-10"]')!);
    expect(onSelectRange).toHaveBeenLastCalledWith({
      start: new Date(2026, 4, 10),
      end: null
    });

    // 2) Start con hora (18:45) + click en día posterior -> normaliza ambos a medianoche
    const startWithTime = new Date(2026, 4, 10, 18, 45, 30);
    rerender(
      <Calendar
        mode="range"
        initialMonth={initialMonth}
        selectedRange={{ start: startWithTime, end: null }}
        onSelectRange={onSelectRange}
      />
    );

    fireEvent.click(container.querySelector('button[data-date="2026-5-15"]')!);
    const rangeResult = onSelectRange.mock.calls[1][0] as DateRange;
    expect(rangeResult.start).toEqual(new Date(2026, 4, 10));
    expect(rangeResult.end).toEqual(new Date(2026, 4, 15));

    // 3) Click en día anterior al start con hora -> ordena [start, end]
    fireEvent.click(container.querySelector('button[data-date="2026-5-6"]')!);
    const invertedResult = onSelectRange.mock.calls[2][0] as DateRange;
    expect(invertedResult.start).toEqual(new Date(2026, 4, 6));
    expect(invertedResult.end).toEqual(new Date(2026, 4, 10));

    // 4) Rango completo con horas marca inicio, fin y días intermedios correctamente
    rerender(
      <Calendar
        mode="range"
        initialMonth={initialMonth}
        selectedRange={{
          start: new Date(2026, 4, 10, 22, 15),
          end: new Date(2026, 4, 12, 8, 5)
        }}
        onSelectRange={onSelectRange}
      />
    );
    expect(
      container.querySelector('button[data-date="2026-5-10"]')?.closest('[role="gridcell"]')
    ).toHaveAttribute('aria-selected', 'true');
    expect(
      container.querySelector('button[data-date="2026-5-12"]')?.closest('[role="gridcell"]')
    ).toHaveAttribute('aria-selected', 'true');
  });

  it('soporta modo multiple agregando y deseleccionando fechas', () => {
    const onSelectMultiple = vi.fn();
    const initialMonth = new Date(2026, 4, 1);
    const { container, rerender } = render(
      <Calendar
        mode="multiple"
        initialMonth={initialMonth}
        selectedDates={[new Date(2026, 4, 5)]}
        onSelectMultiple={onSelectMultiple}
      />
    );

    // Agregar día 8
    fireEvent.click(container.querySelector('button[data-date="2026-5-8"]')!);
    expect(onSelectMultiple).toHaveBeenLastCalledWith([
      new Date(2026, 4, 5),
      new Date(2026, 4, 8)
    ]);

    // Quitar día 5 ya seleccionado
    rerender(
      <Calendar
        mode="multiple"
        initialMonth={initialMonth}
        selectedDates={[new Date(2026, 4, 5), new Date(2026, 4, 8)]}
        onSelectMultiple={onSelectMultiple}
      />
    );
    fireEvent.click(container.querySelector('button[data-date="2026-5-5"]')!);
    expect(onSelectMultiple).toHaveBeenLastCalledWith([new Date(2026, 4, 8)]);
  });

  it('traduce etiquetas y cabecera con locale="en" (Today, Previous month, Next month)', () => {
    render(<Calendar locale="en" initialMonth={new Date(2026, 4, 1)} />);

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/May\s*2026/);
    expect(screen.getByRole('button', { name: 'Go to today' })).toHaveTextContent('Today');
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next month' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Monday' })).toHaveTextContent('Mo');
  });

  it('normaliza eventos con string ISO con hora sin NaN e incluye title en aria-label', () => {
    const initialMonth = new Date(2026, 4, 1);
    const { container } = render(
      <Calendar
        locale="es"
        initialMonth={initialMonth}
        events={[
          { date: '2026-05-14T15:30:00', title: 'Clase Reformer' },
          { date: '2026-05-14', title: 'Evaluación' },
          { date: 'fecha-invalida', title: 'Ignorado' }
        ]}
      />
    );

    const day14 = container.querySelector<HTMLButtonElement>('button[data-date="2026-5-14"]');
    expect(day14).toBeInTheDocument();
    const ariaLabel = day14?.getAttribute('aria-label') ?? '';
    expect(ariaLabel).toContain('Clase Reformer, Evaluación');
    expect(ariaLabel).not.toContain('NaN');
    expect(day14).toHaveAttribute('title', 'Clase Reformer · Evaluación');
  });

  it('permite navegación por teclado dentro de role="grid" (ArrowRight, ArrowDown, Home, End, PageDown)', async () => {
    const initialMonth = new Date(2026, 4, 1); // Mayo 2026 (1 de mayo es viernes)
    const { container } = render(
      <Calendar initialMonth={initialMonth} selected={new Date(2026, 4, 13)} />
    );

    const grid = screen.getByRole('grid');
    expect(grid).toBeInTheDocument();

    const day13 = container.querySelector<HTMLButtonElement>('button[data-date="2026-5-13"]')!;
    act(() => {
      day13.focus();
    });
    expect(day13).toHaveFocus();

    // ArrowRight -> 14
    fireEvent.keyDown(day13, { key: 'ArrowRight' });
    const day14 = container.querySelector<HTMLButtonElement>('button[data-date="2026-5-14"]')!;
    expect(day14).toHaveFocus();

    // ArrowDown -> +7 días -> 21
    fireEvent.keyDown(day14, { key: 'ArrowDown' });
    const day21 = container.querySelector<HTMLButtonElement>('button[data-date="2026-5-21"]')!;
    expect(day21).toHaveFocus();

    // ArrowLeft -> 20
    fireEvent.keyDown(day21, { key: 'ArrowLeft' });
    const day20 = container.querySelector<HTMLButtonElement>('button[data-date="2026-5-20"]')!;
    expect(day20).toHaveFocus();

    // ArrowUp -> 13
    fireEvent.keyDown(day20, { key: 'ArrowUp' });
    expect(day13).toHaveFocus();

    // Home -> lunes de esa semana (11 de mayo 2026)
    fireEvent.keyDown(day13, { key: 'Home' });
    const day11 = container.querySelector<HTMLButtonElement>('button[data-date="2026-5-11"]')!;
    expect(day11).toHaveFocus();

    // End -> domingo de esa semana (17 de mayo 2026)
    fireEvent.keyDown(day11, { key: 'End' });
    const day17 = container.querySelector<HTMLButtonElement>('button[data-date="2026-5-17"]')!;
    expect(day17).toHaveFocus();

    // PageDown -> cambia a Junio 2026
    fireEvent.keyDown(day17, { key: 'PageDown' });
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/Junio\s*2026/);
    });
  });

  it('bloquea días deshabilitados y soporta forwardRef', () => {
    const ref = React.createRef<HTMLDivElement>();
    const onSelect = vi.fn();
    const { container } = render(
      <Calendar
        ref={ref}
        initialMonth={new Date(2026, 4, 1)}
        minDate={new Date(2026, 4, 10)}
        onSelect={onSelect}
      />
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    const disabledDay = container.querySelector<HTMLButtonElement>('button[data-date="2026-5-5"]')!;
    expect(disabledDay).toBeDisabled();
    fireEvent.click(disabledDay);
    expect(onSelect).not.toHaveBeenCalled();
  });
});
