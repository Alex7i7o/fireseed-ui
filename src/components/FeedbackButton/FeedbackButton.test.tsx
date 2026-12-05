/* Developed by FireSeed - Fueling Innovation */
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { FeedbackButton } from './FeedbackButton';

describe('FeedbackButton Component', () => {
  it('completa el ciclo async idle -> loading -> success -> idle', async () => {
    let resolveAction!: () => void;
    const handleClick = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveAction = resolve;
        })
    );

    render(
      <FeedbackButton
        initialText="Guardar cambios"
        loadingText="Guardando..."
        successText="Guardado"
        successDurationMs={250}
        onClick={handleClick}
      />
    );

    const button = screen.getByRole('button', { name: /guardar cambios/i });
    expect(button).not.toBeDisabled();
    expect(button).not.toHaveAttribute('aria-busy');

    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);

    await waitFor(() => {
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute('aria-busy', 'true');
      expect(screen.getByText('Guardando...')).toBeInTheDocument();
    });

    resolveAction();

    await waitFor(() => {
      expect(screen.getByText('Guardado')).toBeInTheDocument();
      expect(button).not.toHaveAttribute('aria-busy');
      expect(button).toBeDisabled();
    });

    await waitFor(
      () => {
        expect(screen.getByText('Guardar cambios')).toBeInTheDocument();
        expect(button).not.toBeDisabled();
      },
      { timeout: 1500 }
    );
  });

  it('captura errores en promesas rechazadas invocando onError sin UnhandledPromiseRejection', async () => {
    const error = new Error('Fallo de red');
    const onError = vi.fn();
    const handleClick = vi.fn(() => Promise.reject(error));

    render(
      <FeedbackButton
        initialText="Enviar"
        loadingText="Enviando..."
        onClick={handleClick}
        onError={onError}
      />
    );

    const button = screen.getByRole('button', { name: /enviar/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(onError).toHaveBeenCalledTimes(1);
      expect(onError).toHaveBeenCalledWith(error);
    });

    await waitFor(() => {
      expect(screen.getByText('Enviar')).toBeInTheDocument();
      expect(button).not.toBeDisabled();
      expect(button).not.toHaveAttribute('aria-busy');
    });
  });

  it('soporta modo controlado con status="loading" y aria-busy', () => {
    const handleClick = vi.fn();
    const { rerender } = render(
      <FeedbackButton
        status="loading"
        initialText="Confirmar"
        loadingText="Procesando..."
        successText="Listo"
        onClick={handleClick}
      />
    );

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByText('Procesando...')).toBeInTheDocument();

    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();

    rerender(
      <FeedbackButton
        status="success"
        initialText="Confirmar"
        loadingText="Procesando..."
        successText="Listo"
        onClick={handleClick}
      />
    );

    expect(button).toBeDisabled();
    expect(button).not.toHaveAttribute('aria-busy');
  });

  it('omite el texto de loading y success cuando size="icon"', () => {
    const { rerender } = render(
      <FeedbackButton
        size="icon"
        status="loading"
        loadingText="Cargando..."
        successText="Completado"
        aria-label="Sincronizar"
      />
    );

    const button = screen.getByRole('button', { name: 'Sincronizar' });
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(screen.queryByText('Cargando...')).not.toBeInTheDocument();
    expect(button.querySelector('svg')).toBeInTheDocument();

    rerender(
      <FeedbackButton
        size="icon"
        status="success"
        loadingText="Cargando..."
        successText="Completado"
        aria-label="Sincronizar"
      />
    );

    expect(screen.queryByText('Completado')).not.toBeInTheDocument();
    expect(button.querySelector('svg')).toBeInTheDocument();
  });
});
