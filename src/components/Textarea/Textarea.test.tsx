/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Textarea } from './Textarea';

describe('Textarea Component', () => {
  it('actualiza el contador de caracteres en modo uncontrolled al escribir', () => {
    const onChange = vi.fn();
    render(
      <Textarea
        label="Biografía"
        showCount
        maxLength={20}
        defaultValue="Hola"
        onChange={onChange}
      />
    );

    const textarea = screen.getByLabelText('Biografía');
    expect(screen.getByText('4 / 20')).toBeInTheDocument();

    fireEvent.change(textarea, { target: { value: 'Hola FireSeed' } });
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByText('13 / 20')).toBeInTheDocument();

    // Al alcanzar maxLength resalta el contador con estilo destructivo
    fireEvent.change(textarea, { target: { value: '12345678901234567890' } });
    const counter = screen.getByText('20 / 20');
    expect(counter.className).toContain('text-destructive');
  });

  it('muestra error con role="alert", aria-invalid="true" y aria-describedby', () => {
    render(
      <Textarea
        label="Comentarios"
        hint="Máximo 200 caracteres"
        error="El mensaje es obligatorio"
      />
    );

    const textarea = screen.getByLabelText('Comentarios');
    const alert = screen.getByRole('alert');

    expect(alert).toHaveTextContent('El mensaje es obligatorio');
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
    expect(textarea).toHaveAttribute('aria-describedby', alert.id);
    expect(screen.queryByText('Máximo 200 caracteres')).not.toBeInTheDocument();
  });

  it('muestra hint y lo vincula mediante aria-describedby cuando no hay error', () => {
    render(<Textarea label="Notas" hint="Visible solo para administradores" />);

    const textarea = screen.getByLabelText('Notas');
    const hint = screen.getByText('Visible solo para administradores');

    expect(textarea).not.toHaveAttribute('aria-invalid', 'true');
    expect(textarea).toHaveAttribute('aria-describedby', hint.id);
  });

  it('aplica resize-none cuando autoResize=true y resize-y por defecto', () => {
    const { rerender } = render(<Textarea label="Descripción" />);
    const textarea = screen.getByLabelText('Descripción');
    expect(textarea.className).toContain('resize-y');
    expect(textarea.className).not.toContain('resize-none');

    rerender(<Textarea label="Descripción" autoResize />);
    expect(textarea.className).toContain('resize-none');
    expect(textarea.className).toContain('overflow-hidden');
  });

  it('soporta forwardRef apuntando al HTMLTextAreaElement', () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} label="Mensaje" autoResize />);

    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
    ref.current?.focus();
    expect(ref.current).toHaveFocus();
  });
});
