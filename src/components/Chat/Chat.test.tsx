/* Developed by FireSeed - Fueling Innovation */
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeAll } from 'vitest';
import { ChatView } from './ChatView';
import { ChatWidget } from './ChatWidget';
import type { ChatMessage } from './Chat.types';

const SAMPLE_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    sender: 'user',
    text: 'Hola, quiero reservar una clase',
    timestamp: '10:00',
  },
  {
    id: '2',
    sender: 'bot',
    text: '¡Claro! ¿Qué horario preferís?',
    timestamp: '10:01',
  },
];

describe('Chat Components (ChatView & ChatWidget)', () => {
  beforeAll(() => {
    if (!HTMLElement.prototype.scrollTo) {
      HTMLElement.prototype.scrollTo = vi.fn();
    }
  });

  describe('ChatView', () => {
    it('renderiza mensajes dentro de una región role="log"', () => {
      render(<ChatView title="Asistente FireSeed" messages={SAMPLE_MESSAGES} />);

      const log = screen.getByRole('log', { name: 'Historial de mensajes' });
      expect(log).toBeInTheDocument();
      expect(log).toHaveAttribute('aria-live', 'polite');
      expect(screen.getByText('Hola, quiero reservar una clase')).toBeInTheDocument();
      expect(screen.getByText('¡Claro! ¿Qué horario preferís?')).toBeInTheDocument();
    });

    it('marca aria-pressed="true" y punto bg-destructive cuando status="paused_human"', () => {
      const handleTogglePause = vi.fn();
      const { container } = render(
        <ChatView
          title="Soporte en vivo"
          messages={SAMPLE_MESSAGES}
          status="paused_human"
          onTogglePauseAI={handleTogglePause}
        />
      );

      expect(screen.getByText('Atención Humana')).toBeInTheDocument();

      const pauseToggleBtn = screen.getByRole('button', { name: 'Reanudar IA' });
      expect(pauseToggleBtn).toHaveAttribute('aria-pressed', 'true');

      const destructiveDots = container.querySelectorAll('span.bg-destructive');
      expect(destructiveDots.length).toBeGreaterThanOrEqual(2);

      fireEvent.click(pauseToggleBtn);
      expect(handleTogglePause).toHaveBeenCalledTimes(1);
    });

    it('renderiza emptyState personalizado cuando no hay mensajes', () => {
      render(
        <ChatView
          title="Chat Vacío"
          messages={[]}
          emptyState={<div data-testid="custom-empty">Sin conversaciones activas</div>}
        />
      );

      expect(screen.getByTestId('custom-empty')).toHaveTextContent('Sin conversaciones activas');
      expect(screen.queryByText('Iniciá una nueva conversación')).not.toBeInTheDocument();
    });
  });

  describe('ChatWidget', () => {
    it('abre y cierra con el botón disparador, expone role="dialog", cierra con Escape y oculta el FAB en mobile al abrir', async () => {
      const handleOpenChange = vi.fn();

      render(
        <ChatWidget
          title="Asistente Virtual"
          messages={SAMPLE_MESSAGES}
          onOpenChange={handleOpenChange}
        />
      );

      const triggerBtn = screen.getByRole('button', { name: 'Abrir chat' });
      expect(triggerBtn).toHaveAttribute('aria-expanded', 'false');
      expect(triggerBtn.parentElement).toHaveClass('flex');
      expect(triggerBtn.parentElement).not.toHaveClass('hidden');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

      // Abrir widget
      fireEvent.click(triggerBtn);
      expect(handleOpenChange).toHaveBeenCalledWith(true);

      const dialog = screen.getByRole('dialog', { name: 'Asistente Virtual' });
      expect(dialog).toBeInTheDocument();

      expect(triggerBtn).toHaveAttribute('aria-expanded', 'true');
      expect(triggerBtn).toHaveAttribute('aria-label', 'Cerrar chat');
      expect(triggerBtn.parentElement).toHaveClass('hidden');
      expect(triggerBtn.parentElement).toHaveClass('sm:flex');

      // Cerrar con Escape
      fireEvent.keyDown(window, { key: 'Escape' });
      expect(handleOpenChange).toHaveBeenCalledWith(false);

      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });

      expect(triggerBtn).toHaveAttribute('aria-expanded', 'false');
      expect(triggerBtn).toHaveAttribute('aria-label', 'Abrir chat');
      expect(triggerBtn.parentElement).not.toHaveClass('hidden');
    });
  });
});
