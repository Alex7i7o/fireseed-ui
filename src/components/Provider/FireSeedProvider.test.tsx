/* Developed by FireSeed - Fueling Innovation */
import { render, screen } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import {
  FireSeedProvider,
  useFireSeedTheme,
  useFireSeedMotion,
  fireseedThemes,
  type PredefinedTheme,
} from './FireSeedProvider';
import { fireseedMotionPresets } from '../../utils/motion';

function MotionInspector() {
  const m = useFireSeedMotion();
  return (
    <div data-testid="motion-inspector">
      <span data-testid="motion-preset">{m.preset ?? 'custom'}</span>
      <span data-testid="motion-reduced">{String(m.reduced)}</span>
      <span data-testid="motion-tactile">{JSON.stringify(m.tactile)}</span>
    </div>
  );
}

function ThemeInspector() {
  const { themeName, tokens, cssVariables } = useFireSeedTheme();
  return (
    <div data-testid="theme-inspector">
      <span data-testid="theme-name">{themeName ?? 'custom'}</span>
      <span data-testid="token-accent">{tokens.accent}</span>
      <span data-testid="token-card">{tokens.card}</span>
      <span data-testid="css-accent">{cssVariables['--color-accent']}</span>
      <span data-testid="css-card">{cssVariables['--color-card']}</span>
    </div>
  );
}

describe('FireSeedProvider Component', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('style');
  });

  it.each(['fireseed', 'dark', 'light'] as PredefinedTheme[])(
    'aplica el preset "%s" en el contenedor y expone cssVariables mediante useFireSeedTheme()',
    (preset) => {
      const { container } = render(
        <FireSeedProvider theme={preset}>
          <ThemeInspector />
        </FireSeedProvider>
      );

      const wrapper = container.querySelector(`[data-fireseed-theme="${preset}"]`) as HTMLElement;
      expect(wrapper).toBeInTheDocument();
      expect(wrapper.style.getPropertyValue('--color-accent')).toBe(fireseedThemes[preset].accent);
      expect(wrapper.style.getPropertyValue('--color-card')).toBe(fireseedThemes[preset].card);

      expect(screen.getByTestId('theme-name')).toHaveTextContent(preset);
      expect(screen.getByTestId('css-accent')).toHaveTextContent(fireseedThemes[preset].accent!);
      expect(screen.getByTestId('css-card')).toHaveTextContent(fireseedThemes[preset].card!);
    }
  );

  it('acepta tokens custom (accent, card) haciendo merge con defaults y los expone en useFireSeedTheme()', () => {
    const { container } = render(
      <FireSeedProvider theme={{ accent: '#EC4899', card: '#1F1035' }}>
        <ThemeInspector />
      </FireSeedProvider>
    );

    const wrapper = container.querySelector('[data-fireseed-theme="custom"]') as HTMLElement;
    expect(wrapper).toBeInTheDocument();
    expect(wrapper.style.getPropertyValue('--color-accent')).toBe('#EC4899');
    expect(wrapper.style.getPropertyValue('--color-card')).toBe('#1F1035');
    expect(wrapper.style.getPropertyValue('--color-background')).toBe(
      fireseedThemes.fireseed.background
    );

    expect(screen.getByTestId('theme-name')).toHaveTextContent('custom');
    expect(screen.getByTestId('token-accent')).toHaveTextContent('#EC4899');
    expect(screen.getByTestId('token-card')).toHaveTextContent('#1F1035');
    expect(screen.getByTestId('css-accent')).toHaveTextContent('#EC4899');
    expect(screen.getByTestId('css-card')).toHaveTextContent('#1F1035');
  });

  it('en modo global={true} inyecta variables en document.documentElement y las limpia al desmontar', () => {
    document.documentElement.style.setProperty('--color-accent', '#111111');

    const { container, unmount } = render(
      <FireSeedProvider global={true} theme={{ accent: '#22C55E', card: '#0F172A' }}>
        <ThemeInspector />
      </FireSeedProvider>
    );

    // En modo global no envuelve en div con data-fireseed-theme
    expect(container.querySelector('[data-fireseed-theme]')).toBeNull();
    expect(document.documentElement.style.getPropertyValue('--color-accent')).toBe('#22C55E');
    expect(document.documentElement.style.getPropertyValue('--color-card')).toBe('#0F172A');

    unmount();

    // Restaura valores previos y elimina los que no existían
    expect(document.documentElement.style.getPropertyValue('--color-accent')).toBe('#111111');
    expect(document.documentElement.style.getPropertyValue('--color-card')).toBe('');
  });

  it('expone los presets globales de físicas vía useFireSeedMotion() y soporta motion="reduced"', () => {
    const { rerender } = render(
      <FireSeedProvider motion="snappy">
        <MotionInspector />
      </FireSeedProvider>
    );

    expect(screen.getByTestId('motion-preset')).toHaveTextContent('snappy');
    expect(screen.getByTestId('motion-reduced')).toHaveTextContent('false');
    expect(screen.getByTestId('motion-tactile')).toHaveTextContent(
      JSON.stringify(fireseedMotionPresets.snappy.tactile)
    );

    rerender(
      <FireSeedProvider motion="reduced">
        <MotionInspector />
      </FireSeedProvider>
    );

    expect(screen.getByTestId('motion-preset')).toHaveTextContent('reduced');
    expect(screen.getByTestId('motion-reduced')).toHaveTextContent('true');
    expect(screen.getByTestId('motion-tactile')).toHaveTextContent(
      JSON.stringify({ duration: 0 })
    );
  });
});
