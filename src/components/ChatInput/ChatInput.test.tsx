/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ChatInput } from './ChatInput';

describe('ChatInput Component', () => {
  it('envía al presionar Enter y NO envía con Shift+Enter', () => {
    const handleSend = vi.fn();
    const handleChange = vi.fn();

    render(
      <ChatInput
        value="Hola equipo"
        onChange={handleChange}
        onSend={handleSend}
      />
    );

    const textarea = screen.getByLabelText('Mensaje');

    fireEvent.keyDown(textarea, { key: 'Enter', shiftKey: true });
    expect(handleSend).not.toHaveBeenCalled();

    fireEvent.keyDown(textarea, { key: 'Enter', shiftKey: false });
    expect(handleSend).toHaveBeenCalledTimes(1);
  });

  it('dispara onSelectPrompt (o onChange por defecto) al hacer clic en quickPrompts', () => {
    const handleSelectPrompt = vi.fn();
    const handleChange = vi.fn();

    const { rerender } = render(
      <ChatInput
        value=""
        onChange={handleChange}
        onSend={() => {}}
        quickPrompts={['Ver horarios', 'Precios']}
        onSelectPrompt={handleSelectPrompt}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Ver horarios' }));
    expect(handleSelectPrompt).toHaveBeenCalledWith('Ver horarios');
    expect(handleChange).not.toHaveBeenCalled();

    rerender(
      <ChatInput
        value=""
        onChange={handleChange}
        onSend={() => {}}
        quickPrompts={['Ver horarios', 'Precios']}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Precios' }));
    expect(handleChange).toHaveBeenCalledWith('Precios');
  });

  it('bloquea entrada, envío y quickPrompts cuando isLoading o disabled están activos y marca aria-busy', () => {
    const handleSend = vi.fn();
    const handleAttach = vi.fn();
    const formRef = React.createRef<HTMLFormElement>();

    const { rerender } = render(
      <ChatInput
        ref={formRef}
        value="Mensaje en curso"
        onChange={() => {}}
        onSend={handleSend}
        onAttach={handleAttach}
        quickPrompts={['Ayuda']}
        isLoading={true}
      />
    );

    const textarea = screen.getByLabelText('Mensaje');
    const sendBtn = screen.getByRole('button', { name: 'Enviar mensaje' });
    const attachBtn = screen.getByRole('button', { name: 'Adjuntar archivo' });
    const promptBtn = screen.getByRole('button', { name: 'Ayuda' });

    expect(formRef.current).toHaveAttribute('aria-busy', 'true');
    expect(sendBtn).toHaveAttribute('aria-busy', 'true');
    expect(textarea).toBeDisabled();
    expect(sendBtn).toBeDisabled();
    expect(attachBtn).toBeDisabled();
    expect(promptBtn).toBeDisabled();

    fireEvent.keyDown(textarea, { key: 'Enter' });
    expect(handleSend).not.toHaveBeenCalled();

    rerender(
      <ChatInput
        ref={formRef}
        value="Mensaje bloqueado"
        onChange={() => {}}
        onSend={handleSend}
        onAttach={handleAttach}
        disabled={true}
        isLoading={false}
      />
    );

    expect(formRef.current).not.toHaveAttribute('aria-busy');
    expect(screen.getByLabelText('Mensaje')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Enviar mensaje' })).toBeDisabled();
  });

  it('invoca onAttach permitiendo disparar un input type="file"', () => {
    const fileInputClick = vi.fn();

    function ChatInputWithFileTrigger() {
      const fileRef = React.useRef<HTMLInputElement>(null);
      return (
        <>
          <input
            ref={fileRef}
            type="file"
            data-testid="hidden-file-input"
            onClick={fileInputClick}
          />
          <ChatInput
            value=""
            onChange={() => {}}
            onSend={() => {}}
            onAttach={() => fileRef.current?.click()}
          />
        </>
      );
    }

    render(<ChatInputWithFileTrigger />);

    const attachBtn = screen.getByRole('button', { name: 'Adjuntar archivo' });
    fireEvent.click(attachBtn);

    expect(fileInputClick).toHaveBeenCalledTimes(1);
  });
});
