/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { DropdownMenu, type DropdownMenuItem } from './index';

describe('DropdownMenu', () => {
  it('abre el menú con role="menu" y role="menuitem" y cierra con Escape restaurando el foco', async () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();
    const items: DropdownMenuItem[] = [
      { id: 'edit', label: 'Editar', onClick: onEdit },
      { id: 'delete', label: 'Eliminar', destructive: true, divider: true, onClick: onDelete }
    ];

    render(<DropdownMenu trigger={<button type="button">Acciones</button>} items={items} />);

    const trigger = screen.getByRole('button', { name: 'Acciones' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);

    const menu = screen.getByRole('menu');
    expect(menu).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getAllByRole('menuitem')).toHaveLength(2);

    // Verifica composición de <Separator> para item.divider
    const separator = screen.getByRole('separator');
    expect(separator).toBeInTheDocument();
    expect(separator).toHaveAttribute('aria-orientation', 'horizontal');

    // Escape cierra el menú y devuelve el foco al trigger
    fireEvent.keyDown(menu, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveFocus();
  });

  it('navega con ArrowDown/ArrowUp saltando ítems disabled y activa el ítem enfocado con Enter/click', async () => {
    const onProfile = vi.fn();
    const onDisabled = vi.fn();
    const onLogout = vi.fn();

    const items: DropdownMenuItem[] = [
      { id: 'profile', label: 'Perfil', onClick: onProfile },
      { id: 'billing', label: 'Facturación', disabled: true, onClick: onDisabled },
      { id: 'logout', label: 'Cerrar sesión', onClick: onLogout }
    ];

    render(<DropdownMenu trigger={<button type="button">Menú</button>} items={items} />);

    const trigger = screen.getByRole('button', { name: 'Menú' });
    fireEvent.click(trigger);

    const menu = screen.getByRole('menu');
    const profileItem = screen.getByRole('menuitem', { name: 'Perfil' });
    const billingItem = screen.getByRole('menuitem', { name: 'Facturación' });
    const logoutItem = screen.getByRole('menuitem', { name: 'Cerrar sesión' });

    expect(billingItem).toBeDisabled();
    expect(billingItem).toHaveAttribute('aria-disabled', 'true');

    // Foco inicial tras requestAnimationFrame
    await waitFor(() => {
      expect(profileItem).toHaveFocus();
    });

    // ArrowDown salta el ítem disabled ('Facturación') y enfoca 'Cerrar sesión'
    fireEvent.keyDown(menu, { key: 'ArrowDown' });
    expect(logoutItem).toHaveFocus();

    // ArrowUp vuelve a 'Perfil' saltando el disabled
    fireEvent.keyDown(menu, { key: 'ArrowUp' });
    expect(profileItem).toHaveFocus();

    // Click directo sobre ítem disabled no ejecuta su callback
    fireEvent.click(billingItem);
    expect(onDisabled).not.toHaveBeenCalled();

    // ArrowDown a 'Cerrar sesión' y activación con teclado (Enter -> activación nativa de <button>)
    fireEvent.keyDown(menu, { key: 'ArrowDown' });
    expect(logoutItem).toHaveFocus();
    expect(document.activeElement?.tagName).toBe('BUTTON');
    fireEvent.keyDown(logoutItem, { key: 'Enter' });
    fireEvent.click(logoutItem);

    expect(onLogout).toHaveBeenCalledTimes(1);
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });
  });

  it('soporta modo controlado con open y onOpenChange y forwardRef', async () => {
    const ref = React.createRef<HTMLDivElement>();
    const onOpenChange = vi.fn();
    const items: DropdownMenuItem[] = [{ id: 'a', label: 'Opción A' }];

    const { rerender } = render(
      <DropdownMenu
        ref={ref}
        trigger={<button type="button">Controlado</button>}
        items={items}
        open={false}
        onOpenChange={onOpenChange}
      />
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    const trigger = screen.getByRole('button', { name: 'Controlado' });
    fireEvent.click(trigger);
    expect(onOpenChange).toHaveBeenCalledWith(true);
    // Sigue cerrado hasta que el padre actualice open={true}
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    rerender(
      <DropdownMenu
        ref={ref}
        trigger={<button type="button">Controlado</button>}
        items={items}
        open={true}
        onOpenChange={onOpenChange}
      />
    );
    expect(screen.getByRole('menu')).toBeInTheDocument();

    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
