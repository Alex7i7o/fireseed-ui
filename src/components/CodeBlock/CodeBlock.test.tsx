/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import Prism from 'prismjs';
import { CodeBlock } from './CodeBlock';

describe('CodeBlock Component', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('aplica resaltado sintáctico con Prism y muestra filename', () => {
    const { container } = render(
      <CodeBlock
        language="typescript"
        filename="utils.ts"
        code={`const total: number = 42;\nexport default total;`}
      />
    );

    expect(screen.getByText('utils.ts')).toBeInTheDocument();
    const codeEl = container.querySelector('code.language-typescript');
    expect(codeEl).toBeInTheDocument();
    expect(codeEl?.querySelector('.token')).toBeInTheDocument();
  });

  it('renderiza números de línea cuando showLineNumbers={true}', () => {
    const { container } = render(
      <CodeBlock
        language="javascript"
        showLineNumbers={true}
        code={`const a = 1;\nconst b = 2;\nconst c = a + b;`}
      />
    );

    const gutter = container.querySelector('[aria-hidden="true"].border-r');
    expect(gutter).toBeInTheDocument();
    expect(gutter).toHaveTextContent('123');
    expect(gutter?.children).toHaveLength(3);
  });

  it('escapa HTML en fallback anti-XSS y nunca inyecta un <script> vivo', () => {
    const payload = '<script>alert(1)</script>';
    const highlightSpy = vi.spyOn(Prism, 'highlight').mockImplementation(() => {
      throw new Error('Grammar error');
    });

    const { container } = render(<CodeBlock language="html" code={payload} />);

    expect(highlightSpy).toHaveBeenCalled();
    expect(container.querySelector('script')).toBeNull();
    const codeEl = container.querySelector('code');
    expect(codeEl?.textContent).toBe(payload);
    expect(codeEl?.innerHTML).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
  });

  it('copia al portapapeles y anuncia estado en región aria-live', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    const { container } = render(
      <CodeBlock code={`  const x = 10;  `} copyLabel="Copiar" copiedLabel="¡Copiado!" />
    );

    const copyBtn = screen.getByRole('button', { name: 'Copiar' });
    expect(copyBtn).toHaveAttribute('type', 'button');

    fireEvent.click(copyBtn);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('const x = 10;');
    });

    const liveRegion = container.querySelector('[aria-live="polite"]');
    expect(liveRegion).toBeInTheDocument();
    await waitFor(() => {
      expect(liveRegion).toHaveTextContent('¡Copiado!');
    });
  });

  it('renderiza botón de descarga con type="button" y dispara la descarga', () => {
    const createObjectURL = vi.fn().mockReturnValue('blob:fireseed-test');
    const revokeObjectURL = vi.fn();
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      writable: true,
      value: createObjectURL,
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      configurable: true,
      writable: true,
      value: revokeObjectURL,
    });
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    const ref = React.createRef<HTMLDivElement>();
    render(
      <CodeBlock
        ref={ref}
        code="echo hello"
        language="bash"
        allowDownload={true}
        downloadFilename="deploy.sh"
      />
    );

    const downloadBtn = screen.getByRole('button', { name: 'Descargar' });
    expect(downloadBtn).toHaveAttribute('type', 'button');

    fireEvent.click(downloadBtn);

    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:fireseed-test');
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
