/* Developed by FireSeed - Fueling Innovation */
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { PasswordRequirements } from './PasswordRequirements';
import type { PasswordRule } from './passwordRules';

describe('PasswordRequirements Component', () => {
  it('renderiza contenedor con aria-live="polite" y oculta la lista cuando está vacío y sin foco', () => {
    const { container } = render(<PasswordRequirements password="" isFocused={false} />);

    const liveRegion = container.firstElementChild;
    expect(liveRegion).toHaveAttribute('aria-live', 'polite');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('valida las reglas por defecto usando <ul> y <li> con estado accesible', () => {
    const { rerender } = render(<PasswordRequirements password="Ab1" isFocused />);

    const list = screen.getByRole('list');
    expect(list.tagName).toBe('UL');

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(4);
    expect(items[0].tagName).toBe('LI');

    // "Ab1": falla longitud (8) y especial, cumple mayúscula y número
    expect(items[0]).toHaveTextContent('Pendiente: Mínimo 8 caracteres');
    expect(items[1]).toHaveTextContent('Cumplido: Al menos una mayúscula');
    expect(items[2]).toHaveTextContent('Cumplido: Al menos un número');
    expect(items[3]).toHaveTextContent('Pendiente: Carácter especial (!@#$...)');

    rerender(<PasswordRequirements password="Abcdef1!" isFocused />);

    const updatedItems = screen.getAllByRole('listitem');
    updatedItems.forEach((item) => {
      expect(item).toHaveTextContent(/^Cumplido:/);
    });
  });

  it('soporta reglas personalizadas mediante la prop rules', () => {
    const customRules: PasswordRule[] = [
      { id: 'min12', label: 'Al menos 12 caracteres', test: (pwd) => pwd.length >= 12 },
      { id: 'noSpace', label: 'Sin espacios', test: (pwd) => !/\s/.test(pwd) }
    ];

    render(<PasswordRequirements password="clave segura" rules={customRules} />);

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('Cumplido: Al menos 12 caracteres');
    expect(items[1]).toHaveTextContent('Pendiente: Sin espacios');
  });

  it('muestra coincidencia y no coincidencia cuando showConfirm=true', () => {
    const { rerender } = render(
      <PasswordRequirements
        password="Password1!"
        passwordConfirm="Password1?"
        showConfirm
      />
    );

    expect(screen.getByText('Las contraseñas no coinciden aún')).toBeInTheDocument();
    expect(screen.queryByText('Las contraseñas coinciden')).not.toBeInTheDocument();

    rerender(
      <PasswordRequirements
        password="Password1!"
        passwordConfirm="Password1!"
        showConfirm
      />
    );

    expect(screen.getByText('Las contraseñas coinciden')).toBeInTheDocument();
    expect(screen.queryByText('Las contraseñas no coinciden aún')).not.toBeInTheDocument();
  });
});
