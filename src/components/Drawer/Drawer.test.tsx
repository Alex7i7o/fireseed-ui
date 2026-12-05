/* Developed by FireSeed - Fueling Innovation */
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { Drawer } from './Drawer';
import { FireSeedProvider } from '../Provider';

describe('Drawer Component', () => {
  afterEach(() => {
    document.body.style.overflow = '';
  });

  it('renderiza role="dialog", aria-modal="true", título, descripción y footer slot cuando está abierto', () => {
    render(
      <Drawer
        isOpen={true}
        onClose={() => {}}
        title="Detalles del turno"
        description="Configurá los datos de la reserva"
        footer={<button type="button">Guardar cambios</button>}
      >
        <p>Contenido principal del drawer</p>
      </Drawer>
    );

    const dialog = screen.getByRole('dialog', { name: 'Detalles del turno' });
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleDescription('Configurá los datos de la reserva');
    expect(screen.getByText('Contenido principal del drawer')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Guardar cambios' })).toBeInTheDocument();
  });

  it('cierra el drawer al presionar la tecla Escape', () => {
    const handleClose = vi.fn();
    render(
      <Drawer isOpen={true} onClose={handleClose} title="Panel Escape">
        <p>Cuerpo</p>
      </Drawer>
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('preserva las variables CSS de FireSeedProvider (global={false}) dentro del portal', () => {
    render(
      <FireSeedProvider global={false} theme={{ accent: '#E11D48', card: '#1E1B4B' }}>
        <Drawer isOpen={true} onClose={() => {}} title="Drawer Tematizado">
          <p>Contenido con tema</p>
        </Drawer>
      </FireSeedProvider>
    );

    const dialog = screen.getByRole('dialog', { name: 'Drawer Tematizado' });
    const portalWrapper = dialog.parentElement;
    expect(portalWrapper).not.toBeNull();
    expect(portalWrapper?.style.getPropertyValue('--color-accent')).toBe('#E11D48');
    expect(portalWrapper?.style.getPropertyValue('--color-card')).toBe('#1E1B4B');
  });

  it('deja document.body.style.overflow intacto cuando monta con isOpen={false} y restaura al cerrar', () => {
    document.body.style.overflow = 'auto';

    const { rerender, unmount } = render(
      <Drawer isOpen={false} onClose={() => {}} title="Cerrado inicialmente">
        <p>Oculto</p>
      </Drawer>
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('auto');

    rerender(
      <Drawer isOpen={true} onClose={() => {}} title="Cerrado inicialmente">
        <p>Abierto</p>
      </Drawer>
    );

    expect(document.body.style.overflow).toBe('hidden');

    unmount();
    expect(document.body.style.overflow).toBe('auto');
  });
});
