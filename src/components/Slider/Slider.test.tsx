/* Developed by FireSeed - Fueling Innovation */
import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Slider } from './Slider';

describe('Slider Component', () => {
  it('funciona en modo uncontrolled con defaultValue y actualiza el valor mostrado', () => {
    const onChange = vi.fn();
    render(
      <Slider
        label="Volumen"
        min={0}
        max={100}
        defaultValue={25}
        formatValue={(v) => `${v}%`}
        onChange={onChange}
      />
    );

    const slider = screen.getByRole('slider', { name: 'Volumen' }) as HTMLInputElement;
    expect(slider.value).toBe('25');
    expect(screen.getByText('25%')).toBeInTheDocument();

    fireEvent.change(slider, { target: { value: '70' } });
    expect(onChange).toHaveBeenCalledWith(70);
    expect(slider.value).toBe('70');
    expect(screen.getByText('70%')).toBeInTheDocument();
  });

  it('funciona en modo controlled (value + onChange)', () => {
    const onChangeSpy = vi.fn();

    function ControlledSlider() {
      const [val, setVal] = useState(40);
      return (
        <Slider
          label="Brillo"
          value={val}
          onChange={(next) => {
            onChangeSpy(next);
            setVal(next);
          }}
        />
      );
    }

    render(<ControlledSlider />);
    const slider = screen.getByRole('slider', { name: 'Brillo' }) as HTMLInputElement;
    expect(slider.value).toBe('40');

    fireEvent.change(slider, { target: { value: '85' } });
    expect(onChangeSpy).toHaveBeenCalledWith(85);
    expect(slider.value).toBe('85');
  });

  it('no produce NaN% en estilos de pista ni thumb cuando max === min', () => {
    const { container } = render(
      <Slider label="Rango constante" min={50} max={50} value={50} />
    );

    const styledNodes = container.querySelectorAll<HTMLElement>('[style]');
    expect(styledNodes.length).toBeGreaterThanOrEqual(2);

    styledNodes.forEach((node) => {
      const styleAttr = node.getAttribute('style') ?? '';
      expect(styleAttr).not.toContain('NaN');
    });

    const thumb = container.querySelector<HTMLElement>('[aria-hidden="true"]');
    expect(thumb?.style.left).toBe('calc(0% + 10px)');
  });

  it('vincula <label htmlFor> con el input y expone aria-valuetext formateado o personalizado', () => {
    const { rerender } = render(
      <Slider
        id="temp-slider"
        label="Temperatura"
        value={22}
        min={16}
        max={30}
        formatValue={(v) => `${v}°C`}
      />
    );

    const slider = screen.getByLabelText('Temperatura');
    expect(slider).toHaveAttribute('id', 'temp-slider');
    expect(slider).toHaveAttribute('aria-valuetext', '22°C');

    rerender(
      <Slider
        id="temp-slider"
        label="Temperatura"
        value={22}
        min={16}
        max={30}
        aria-valuetext="22 grados Celsius"
      />
    );
    expect(slider).toHaveAttribute('aria-valuetext', '22 grados Celsius');
  });

  it('bloquea interacción y no llama a onChange cuando disabled=true', () => {
    const onChange = vi.fn();
    render(<Slider label="Bloqueado" defaultValue={30} disabled onChange={onChange} />);

    const slider = screen.getByRole('slider', { name: 'Bloqueado' });
    expect(slider).toBeDisabled();

    fireEvent.change(slider, { target: { value: '80' } });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('soporta forwardRef apuntando al HTMLInputElement', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Slider ref={ref} label="Ref Slider" defaultValue={10} />);

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.type).toBe('range');
  });
});
