/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Avatar, AvatarGroup } from './index';

describe('Avatar & AvatarGroup Components', () => {
  it('deriva el atributo alt a partir de name cuando no se provee alt', () => {
    render(<Avatar src="https://example.com/alex.png" name="Alex Agüero" />);
    const img = screen.getByRole('img', { name: 'Alex Agüero' });
    expect(img.tagName).toBe('IMG');
    expect(img).toHaveAttribute('src', 'https://example.com/alex.png');
    expect(img).toHaveAttribute('alt', 'Alex Agüero');
  });

  it('resetea hasError cuando cambia la prop src y vuelve a intentar renderizar la imagen', () => {
    const { rerender } = render(
      <Avatar src="https://example.com/broken.png" name="Sofía Luna" />
    );

    const brokenImg = screen.getByRole('img', { name: 'Sofía Luna' });
    expect(brokenImg.tagName).toBe('IMG');

    // Simular fallo de carga -> cae a iniciales "SL"
    fireEvent.error(brokenImg);
    expect(screen.getByText('SL')).toBeInTheDocument();
    expect(document.querySelector('img')).toBeNull();

    // Cambiar src -> debe resetear hasError y volver a montar <img>
    rerender(<Avatar src="https://example.com/valid.png" name="Sofía Luna" />);
    const recoveredImg = screen.getByRole('img', { name: 'Sofía Luna' });
    expect(recoveredImg.tagName).toBe('IMG');
    expect(recoveredImg).toHaveAttribute('src', 'https://example.com/valid.png');
  });

  it('prioriza fallback sobre iniciales cuando ambos están presentes y muestra iniciales si no hay fallback', () => {
    const { rerender } = render(
      <Avatar name="Juan Pérez" fallback={<span data-testid="custom-fallback">★</span>} />
    );

    expect(screen.getByTestId('custom-fallback')).toBeInTheDocument();
    expect(screen.queryByText('JP')).not.toBeInTheDocument();

    rerender(<Avatar name="Juan Pérez" />);
    expect(screen.getByText('JP')).toBeInTheDocument();

    rerender(<Avatar name="FireSeed" />);
    expect(screen.getByText('FI')).toBeInTheDocument();
  });

  it('renderiza el indicador de status accesible cuando se especifica', () => {
    render(<Avatar name="Ana" status="online" />);
    const status = screen.getByRole('status', { name: 'En línea' });
    expect(status).toBeInTheDocument();
    expect(status.className).toContain('bg-success');
  });

  it('AvatarGroup propaga size y shape por context y muestra contador +N cuando excede max', () => {
    render(
      <AvatarGroup size="lg" shape="square" max={2}>
        <Avatar name="Uno Test" data-testid="avatar-1" />
        <Avatar name="Dos Test" data-testid="avatar-2" />
        <Avatar name="Tres Test" data-testid="avatar-3" />
        <Avatar name="Cuatro Test" data-testid="avatar-4" />
      </AvatarGroup>
    );

    expect(screen.getByRole('group', { name: 'Grupo de avatares' })).toBeInTheDocument();

    const av1 = screen.getByTestId('avatar-1');
    const av2 = screen.getByTestId('avatar-2');
    expect(av1.className).toContain('w-12');
    expect(av2.className).toContain('h-12');
    expect(av1.querySelector('[role="img"]')?.className).toContain('rounded-2xl');

    expect(screen.queryByTestId('avatar-3')).not.toBeInTheDocument();
    expect(screen.queryByTestId('avatar-4')).not.toBeInTheDocument();

    const counter = screen.getByLabelText('2 más');
    expect(counter).toHaveTextContent('+2');
    expect(counter.className).toContain('w-12');
    expect(counter.className).toContain('rounded-2xl');
  });

  it('permite que un Avatar hijo sobrescriba el size/shape del AvatarGroup y soporta forwardRef', () => {
    const groupRef = React.createRef<HTMLDivElement>();
    const avatarRef = React.createRef<HTMLDivElement>();

    render(
      <AvatarGroup ref={groupRef} size="sm" shape="circle">
        <Avatar ref={avatarRef} name="Override User" size="xl" shape="square" />
      </AvatarGroup>
    );

    expect(groupRef.current).toBeInstanceOf(HTMLDivElement);
    expect(avatarRef.current).toBeInstanceOf(HTMLDivElement);
    expect(avatarRef.current?.className).toContain('w-16');
    expect(avatarRef.current?.querySelector('[role="img"]')?.className).toContain('rounded-2xl');
  });
});
