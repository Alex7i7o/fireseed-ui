/* Developed by FireSeed - Fueling Innovation */
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PrivacyProvider, PrivacySpoiler, PrivacyToggle } from './index';

describe('PrivacySpoiler & PrivacyProvider', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('oculta el contenido por defecto con strictMask y aria-hidden', () => {
    render(<PrivacySpoiler>$ 1.840.000</PrivacySpoiler>);

    const trigger = screen.getByRole('button', { name: /revelar dato sensible/i });
    expect(trigger).toHaveAttribute('aria-pressed', 'false');

    const content = screen.getByText('$ 1.840.000');
    expect(content).toHaveAttribute('aria-hidden', 'true');
    expect(content.className).toContain('opacity-0');
    expect(content.className).toContain('select-none');
  });

  it('revela y vuelve a ocultar con clic y teclado (Enter / Space) llamando a onRevealChange', () => {
    const onRevealChange = vi.fn();
    render(
      <PrivacySpoiler onRevealChange={onRevealChange}>
        $ 55.000
      </PrivacySpoiler>
    );

    const trigger = screen.getByRole('button');
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-pressed', 'true');
    expect(onRevealChange).toHaveBeenCalledWith(true);

    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(trigger).toHaveAttribute('aria-pressed', 'false');
    expect(onRevealChange).toHaveBeenCalledWith(false);

    fireEvent.keyDown(trigger, { key: ' ' });
    expect(trigger).toHaveAttribute('aria-pressed', 'true');
  });

  it('mantiene maskedWidth constante al revelar para evitar cambios de tamaño (0 layout shift)', () => {
    render(<PrivacySpoiler maskedWidth="9ch">$ 99.000</PrivacySpoiler>);
    const trigger = screen.getByRole('button');
    expect(trigger.style.minWidth).toBe('9ch');

    fireEvent.click(trigger);
    expect(trigger.style.minWidth).toBe('9ch');
  });

  it('sincroniza múltiples spoilers con PrivacyProvider + PrivacyToggle y resetea overrides individuales', () => {
    render(
      <PrivacyProvider defaultRevealed={false} storageKey="test:privacy-mode">
        <PrivacyToggle labelHidden="Mostrar montos" labelVisible="Ocultar montos" />
        <PrivacySpoiler ariaLabel="Monto A">$ 100.000</PrivacySpoiler>
        <PrivacySpoiler ariaLabel="Monto B">$ 250.000</PrivacySpoiler>
      </PrivacyProvider>
    );

    const toggle = screen.getByRole('button', { name: 'Mostrar montos' });
    const montoA = screen.getByRole('button', { name: 'Monto A' });
    const montoB = screen.getByRole('button', { name: 'Monto B' });

    // Override individual: destapar solo Monto A
    fireEvent.click(montoA);
    expect(montoA).toHaveAttribute('aria-pressed', 'true');
    expect(montoB).toHaveAttribute('aria-pressed', 'false');

    // Toggle global -> todo visible + persistencia en localStorage
    fireEvent.click(toggle);
    expect(montoA).toHaveAttribute('aria-pressed', 'true');
    expect(montoB).toHaveAttribute('aria-pressed', 'true');
    expect(window.localStorage.getItem('test:privacy-mode')).toBe('true');

    // Override individual: ocultar solo Monto B
    fireEvent.click(montoB);
    expect(montoA).toHaveAttribute('aria-pressed', 'true');
    expect(montoB).toHaveAttribute('aria-pressed', 'false');

    // Toggle global de nuevo -> resetea todos los overrides a oculto
    fireEvent.click(screen.getByRole('button', { name: 'Ocultar montos' }));
    expect(montoA).toHaveAttribute('aria-pressed', 'false');
    expect(montoB).toHaveAttribute('aria-pressed', 'false');
    expect(window.localStorage.getItem('test:privacy-mode')).toBe('false');
  });

  it('respeta revealOn="none" y modo controlado', () => {
    render(
      <PrivacySpoiler revealOn="none" revealed={false}>
        Dato bloqueado
      </PrivacySpoiler>
    );
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByText('Dato bloqueado')).toHaveAttribute('aria-hidden', 'true');
  });
});
