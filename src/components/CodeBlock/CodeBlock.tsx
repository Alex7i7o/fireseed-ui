/* Developed by FireSeed - Fueling Innovation */
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Prism } from './prismSetup';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-python';

import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Download, Terminal, FileCode2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { useFireSeedMotion } from '../Provider';

export type CodeBlockLanguage =
  | 'tsx'
  | 'typescript'
  | 'javascript'
  | 'jsx'
  | 'css'
  | 'bash'
  | 'json'
  | 'python'
  | 'html';

export interface CodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  code: string;
  language?: CodeBlockLanguage;
  filename?: string;
  allowDownload?: boolean;
  downloadFilename?: string;
  showLineNumbers?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  downloadLabel?: string;
}

const LANGUAGE_EXTENSIONS: Record<CodeBlockLanguage, string> = {
  typescript: 'ts',
  tsx: 'tsx',
  javascript: 'js',
  jsx: 'jsx',
  bash: 'sh',
  python: 'py',
  css: 'css',
  json: 'json',
  html: 'html',
};

const PRISM_GRAMMAR_MAP: Record<CodeBlockLanguage, string> = {
  tsx: 'tsx',
  typescript: 'typescript',
  javascript: 'javascript',
  jsx: 'jsx',
  css: 'css',
  bash: 'bash',
  json: 'json',
  python: 'python',
  html: 'markup',
};

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  (
    {
      code,
      language = 'tsx',
      filename,
      allowDownload = false,
      downloadFilename,
      showLineNumbers = false,
      copyLabel = 'Copiar',
      copiedLabel = '¡Copiado!',
      downloadLabel = 'Descargar',
      className,
      ...props
    },
    ref
  ) => {
    const m = useFireSeedMotion();
    const [copied, setCopied] = useState(false);
    const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      return () => {
        if (copyTimeoutRef.current !== null) {
          clearTimeout(copyTimeoutRef.current);
        }
      };
    }, []);

    const trimmedCode = useMemo(() => code.trim(), [code]);

    const lineCount = useMemo(
      () => (trimmedCode.length > 0 ? trimmedCode.split('\n').length : 0),
      [trimmedCode]
    );

    const highlightedHtml = useMemo(() => {
      const prismLang = PRISM_GRAMMAR_MAP[language] ?? language;
      const grammar =
        Prism.languages[prismLang] || Prism.languages.javascript || Prism.languages.markup;
      if (!grammar) {
        return escapeHtml(trimmedCode);
      }
      try {
        return Prism.highlight(trimmedCode, grammar, prismLang);
      } catch {
        return escapeHtml(trimmedCode);
      }
    }, [trimmedCode, language]);

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(trimmedCode);
        haptics.success();
        setCopied(true);
        if (copyTimeoutRef.current !== null) {
          clearTimeout(copyTimeoutRef.current);
        }
        copyTimeoutRef.current = setTimeout(() => {
          setCopied(false);
          copyTimeoutRef.current = null;
        }, 2000);
      } catch {
        // Clipboard no disponible en contexto inseguro
      }
    };

    const handleDownload = () => {
      haptics.light();
      const ext = LANGUAGE_EXTENSIONS[language] ?? 'txt';
      const fileName = downloadFilename || filename || `snippet.${ext}`;
      const blob = new Blob([trimmedCode], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    };

    const isTerminal = language === 'bash';

    return (
      <div
        ref={ref}
        className={cn(
          'group rounded-2xl overflow-hidden border border-border bg-surface-sunken text-foreground shadow-soft transition-colors duration-300 motion-reduce:transition-none font-mono text-xs sm:text-sm',
          className
        )}
        {...props}
      >
        {/* Header estilo IDE */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-card/50 border-b border-border select-none">
          <div className="flex items-center gap-2.5 truncate">
            {/* Semáforo IDE decorativo */}
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-destructive/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-warning/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-success/70" />
            </div>

            <div className="flex items-center gap-1.5 ml-1 truncate text-muted-foreground">
              {isTerminal ? (
                <Terminal className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
              ) : (
                <FileCode2
                  className="w-3.5 h-3.5 text-muted-foreground shrink-0"
                  aria-hidden="true"
                />
              )}
              <span className="text-[11px] sm:text-xs font-semibold truncate text-foreground font-mono">
                {filename || (isTerminal ? 'Terminal' : language.toUpperCase())}
              </span>
            </div>
          </div>

          {/* Acciones: Descargar y Copiar */}
          <div className="flex items-center gap-1.5 shrink-0">
            {allowDownload && (
              <motion.button
                type="button"
                onClick={handleDownload}
                aria-label={downloadLabel}
                title={downloadLabel}
                whileTap={m.reduced ? undefined : { scale: 0.95 }}
                transition={m.tactile}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-sunken hover:bg-card border border-border text-foreground text-xs transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Download className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span className="hidden sm:inline font-sans text-[11px]">{downloadLabel}</span>
              </motion.button>
            )}

            <motion.button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? copiedLabel : copyLabel}
              title={copied ? copiedLabel : copyLabel}
              whileTap={m.reduced ? undefined : { scale: 0.95 }}
              transition={m.tactile}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-sunken hover:bg-card border border-border text-foreground text-xs transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="check"
                    initial={m.reduced ? false : { opacity: 0, scale: 0.65 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={m.reduced ? { opacity: 0 } : { opacity: 0, scale: 0.65 }}
                    transition={m.bouncy}
                    className="inline-flex items-center justify-center"
                  >
                    <Check className="w-3.5 h-3.5 text-success stroke-[3]" aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={m.reduced ? false : { opacity: 0, scale: 0.65 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={m.reduced ? { opacity: 0 } : { opacity: 0, scale: 0.65 }}
                    transition={m.bouncy}
                    className="inline-flex items-center justify-center"
                  >
                    <Copy className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
              {copied ? (
                <span className="text-success font-semibold font-sans text-[11px]">
                  {copiedLabel}
                </span>
              ) : (
                <span className="hidden sm:inline font-sans text-[11px]">{copyLabel}</span>
              )}
            </motion.button>
            <span className="sr-only" aria-live="polite">
              {copied ? copiedLabel : ''}
            </span>
          </div>
        </div>

        {/* Contenedor de Código con Highlighting Prism */}
        <div className="relative overflow-x-auto p-4 sm:p-5 text-foreground custom-scrollbar">
          <div className="flex items-start">
            {showLineNumbers && lineCount > 0 && (
              <div
                aria-hidden="true"
                className="select-none pr-4 mr-4 border-r border-border text-right font-mono text-xs sm:text-[13px] leading-[1.6] text-muted-foreground/60 shrink-0"
              >
                {Array.from({ length: lineCount }, (_, idx) => (
                  <div key={idx + 1}>{idx + 1}</div>
                ))}
              </div>
            )}

            <pre
              tabIndex={0}
              className="flex-1 min-w-0 font-mono text-xs sm:text-[13px] leading-[1.6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
            >
              <code
                className={`language-${PRISM_GRAMMAR_MAP[language] ?? language}`}
                dangerouslySetInnerHTML={{ __html: highlightedHtml }}
              />
            </pre>
          </div>
        </div>
      </div>
    );
  }
);

CodeBlock.displayName = 'CodeBlock';
