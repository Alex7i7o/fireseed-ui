/* Developed by FireSeed - Fueling Innovation */
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ChatBubble } from './ChatBubble';

describe('ChatBubble Component', () => {
  it('renderiza mensaje del usuario correctamente con estado read contrastado', () => {
    render(
      <ChatBubble
        sender="user"
        senderName="Camila Rossi"
        timestamp="18:32"
        status="read"
        text="Hola, quiero consultar turnos"
      />
    );

    expect(screen.getByText('Hola, quiero consultar turnos')).toBeInTheDocument();
    expect(screen.getByText('Camila Rossi')).toBeInTheDocument();
    expect(screen.getByText('18:32')).toBeInTheDocument();

    const readStatus = screen.getByRole('img', { name: 'Leído' });
    expect(readStatus).toBeInTheDocument();
    expect(readStatus).toHaveClass('text-accent-foreground');
    expect(readStatus).toHaveClass('opacity-100');
  });

  it('renderiza mensaje del asistente IA con toolsExecuted y acciones interactivas', () => {
    const handleAction = vi.fn();
    const handleAltAction = vi.fn();

    render(
      <ChatBubble
        sender="bot"
        senderName="Asistente FireSeed"
        timestamp="18:33"
        text="Perfecto, ¿para qué día te gustaría?"
        toolsExecuted={['consultar_disponibilidad', 'validar_cupo']}
        actions={[
          { label: 'Jueves 18:30 hs', onClick: handleAction, variant: 'gold' },
          { label: 'Viernes 09:00 hs', onClick: handleAltAction, variant: 'outline' },
        ]}
      />
    );

    expect(screen.getByText('Perfecto, ¿para qué día te gustaría?')).toBeInTheDocument();
    expect(screen.getByText('consultar_disponibilidad')).toBeInTheDocument();
    expect(screen.getByText('validar_cupo')).toBeInTheDocument();

    const actionBtn = screen.getByRole('button', { name: /jueves 18:30 hs/i });
    expect(actionBtn).toBeInTheDocument();
    fireEvent.click(actionBtn);
    expect(handleAction).toHaveBeenCalledTimes(1);
    expect(handleAltAction).not.toHaveBeenCalled();
  });

  it('respeta senderLabels y statusLabels personalizados', () => {
    render(
      <ChatBubble
        sender="user"
        senderLabels={{ user: 'You' }}
        status="read"
        statusLabels={{ read: 'Read' }}
        text="Hello!"
      />
    );

    expect(screen.getByText('You')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Read' })).toBeInTheDocument();
  });
});
