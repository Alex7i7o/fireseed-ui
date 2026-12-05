/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import {
  InlineCode,
  Inlinecode,
  type InlineCodeVariant,
  type InlineCodeSize
} from './InlineCode';

describe('InlineCode Component', () => {
  it('renderiza un elemento semántico <code> con la variante y tamaño por defecto', () => {
    render(<InlineCode>npm install</InlineCode>);
    const code = screen.getByText('npm install');

    expect(code).toBeInTheDocument();
    expect(code.tagName).toBe('CODE');
    expect(code.className).toContain('font-mono');
    expect(code.className).toContain('bg-surface-sunken');
    expect(code.className).toContain('text-xs');
  });

  it('exporta el alias deprecado Inlinecode apuntando al mismo componente InlineCode', () => {
    expect(Inlinecode).toBe(InlineCode);

    render(<Inlinecode variant="terminal">git status</Inlinecode>);
    const code = screen.getByText('git status');
    expect(code.tagName).toBe('CODE');
    expect(code.className).toContain('text-success');
  });

  it.each<[InlineCodeVariant, string]>([
    ['solid', 'bg-surface-sunken'],
    ['terminal', 'bg-success/10'],
    ['accent', 'bg-accent/15']
  ])('aplica correctamente la variante %s', (variant, expectedClass) => {
    render(<InlineCode variant={variant}>snippet</InlineCode>);
    const code = screen.getByText('snippet');
    expect(code.className).toContain(expectedClass);
  });

  it.each<[InlineCodeSize, string[]]>([
    ['sm', ['text-[11px]', 'px-1.5', 'py-0.5']],
    ['md', ['text-xs', 'px-2', 'py-0.5']],
    ['lg', ['text-sm', 'px-2.5', 'py-1']]
  ])('aplica tamaños reales para %s sin clases basura', (size, expectedClasses) => {
    render(<InlineCode size={size}>const x = 1;</InlineCode>);
    const code = screen.getByText('const x = 1;');

    for (const cls of expectedClasses) {
      expect(code.className).toContain(cls);
    }
    expect(code.className).not.toContain('undefined');
    expect(code.className).not.toContain('null');
  });

  it('soporta forwardRef apuntando al elemento <code>', () => {
    const ref = React.createRef<HTMLElement>();
    render(<InlineCode ref={ref}>ref-code</InlineCode>);
    expect(ref.current).toBeInstanceOf(HTMLElement);
    expect(ref.current?.tagName).toBe('CODE');
  });
});
