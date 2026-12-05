/* Developed by FireSeed - Fueling Innovation */
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ConfirmModal } from './ConfirmModal';

describe('ConfirmModal Component', () => {
  it('renderiza con role="alertdialog" cuando isOpen=true y nada cuando isOpen=false', () => {
    const { rerender } = render(
      <ConfirmModal
        isOpen={false}
        onClose={() => {}}
        onConfirm={() => {}}
        title="Eliminar registro"
        message="Esta acción no se puede deshacer."
      />
    );

    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();

    rerender(
      <ConfirmModal
        isOpen={true}
        onClose={() => {}}
        onConfirm={() => {}}
        title="Eliminar registro"
        message="Esta acción no se puede deshacer."
      />
    );

    const dialog = screen.getByRole('alertdialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText('Eliminar registro')).toBeInTheDocument();
    expect(screen.getByText('Esta acción no se puede deshacer.')).toBeInTheDocument();
  });

  it('ejecuta confirmación async, bloquea Cancelar mientras procesa y llama onClose al finalizar', async () => {
    let resolveConfirm!: () => void;
    const onConfirm = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveConfirm = resolve;
        })
    );
    const onClose = vi.fn();

    render(
      <ConfirmModal
        isOpen={true}
        onClose={onClose}
        onConfirm={onConfirm}
        title="Confirmar baja"
        message="¿Deseás confirmar la baja?"
        confirmText="Sí, confirmar"
        cancelText="Cancelar"
        loadingText="Procesando..."
        successText="Listo"
      />
    );

    const cancelBtn = screen.getByRole('button', { name: 'Cancelar' });
    const confirmBtn = screen.getByRole('button', { name: 'Sí, confirmar' });
    expect(cancelBtn).not.toBeDisabled();

    fireEvent.click(confirmBtn);
    expect(onConfirm).toHaveBeenCalledTimes(1);

    await waitFor(() => {
      expect(cancelBtn).toBeDisabled();
      expect(confirmBtn).toHaveAttribute('aria-busy', 'true');
      expect(screen.queryByRole('button', { name: /cerrar modal/i })).not.toBeInTheDocument();
    });

    // Intentar cancelar o presionar Escape durante el proceso no debe cerrar
    fireEvent.click(cancelBtn);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();

    resolveConfirm();

    await waitFor(
      () => {
        expect(onClose).toHaveBeenCalledTimes(1);
      },
      { timeout: 1500 }
    );
  });

  it('permite recuperar el estado y no cierra si onConfirm rechaza', async () => {
    const onConfirm = vi.fn(() => Promise.reject(new Error('Error del servidor')));
    const onClose = vi.fn();

    render(
      <ConfirmModal
        isOpen={true}
        onClose={onClose}
        onConfirm={onConfirm}
        message="¿Eliminar?"
        confirmText="Eliminar"
        cancelText="Cancelar"
        isDestructive
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Eliminar' }));

    await waitFor(() => {
      expect(onConfirm).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('button', { name: 'Cancelar' })).not.toBeDisabled();
    });

    expect(onClose).not.toHaveBeenCalled();
  });

  it('acepta message como ReactNode complejo', () => {
    render(
      <ConfirmModal
        isOpen={true}
        onClose={() => {}}
        onConfirm={() => {}}
        title="Revocar acceso"
        message={
          <span>
            Vas a revocar el acceso de <strong data-testid="target-user">Camila Rossi</strong> al
            estudio.
          </span>
        }
      />
    );

    const strong = screen.getByTestId('target-user');
    expect(strong.tagName).toBe('STRONG');
    expect(strong).toHaveTextContent('Camila Rossi');
    expect(screen.getByText(/Vas a revocar el acceso de/i)).toBeInTheDocument();
  });
});
