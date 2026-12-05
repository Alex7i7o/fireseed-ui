/* Developed by FireSeed - Fueling Innovation */
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { StarRating } from './StarRating';

describe('StarRating Component', () => {
  it('renderiza etiquetas con singular y plural correctos (1 estrella vs 3 estrellas)', () => {
    render(<StarRating value={0} max={5} onChange={() => {}} />);

    expect(screen.getByRole('radiogroup')).toBeInTheDocument();
    expect(
      screen.getByRole('radio', { name: 'Calificar con 1 estrella de 5' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('radio', { name: 'Calificar con 3 estrellas de 5' })
    ).toBeInTheDocument();
  });

  it('selecciona calificación por click y navega con ArrowRight / ArrowLeft', () => {
    const handleChange = vi.fn();
    const { rerender } = render(<StarRating value={2} max={5} onChange={handleChange} />);

    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(5);
    expect(radios[1]).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(radios[3]);
    expect(handleChange).toHaveBeenCalledWith(4);

    // ArrowRight desde la estrella 2 -> selecciona 3 y mueve foco
    fireEvent.keyDown(radios[1], { key: 'ArrowRight' });
    expect(handleChange).toHaveBeenCalledWith(3);
    expect(document.activeElement).toBe(radios[2]);

    rerender(<StarRating value={3} max={5} onChange={handleChange} />);

    // ArrowLeft desde la estrella 3 -> selecciona 2 y mueve foco
    fireEvent.keyDown(radios[2], { key: 'ArrowLeft' });
    expect(handleChange).toHaveBeenCalledWith(2);
    expect(document.activeElement).toBe(radios[1]);
  });

  it('renderiza modo readOnly con role="img" y sin controles interactivos', () => {
    const handleChange = vi.fn();
    render(<StarRating value={4} max={5} readOnly onChange={handleChange} />);

    const img = screen.getByRole('img', { name: 'Calificación: 4 de 5 estrellas' });
    expect(img).toBeInTheDocument();
    expect(screen.queryByRole('radiogroup')).not.toBeInTheDocument();
    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
  });

  it('respeta singular en readOnly cuando max=1', () => {
    render(<StarRating value={1} max={1} readOnly />);

    expect(
      screen.getByRole('img', { name: 'Calificación: 1 de 1 estrella' })
    ).toBeInTheDocument();
  });

  it('bloquea interacción por click y teclado cuando disabled=true', () => {
    const handleChange = vi.fn();
    render(<StarRating value={2} disabled onChange={handleChange} />);

    const group = screen.getByRole('radiogroup');
    expect(group).toHaveAttribute('aria-disabled', 'true');

    const radios = screen.getAllByRole('radio');
    radios.forEach((radio) => {
      expect(radio).toBeDisabled();
      expect(radio).toHaveAttribute('tabindex', '-1');
    });

    fireEvent.click(radios[4]);
    fireEvent.keyDown(radios[1], { key: 'ArrowRight' });
    expect(handleChange).not.toHaveBeenCalled();
  });
});
