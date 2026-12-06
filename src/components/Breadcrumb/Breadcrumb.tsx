/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useFireSeedMotion } from '../Provider';
import { cn } from '../../utils/cn';

export interface BreadcrumbItem {
  label: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  ariaLabel?: string;
  renderLink?: (
    item: BreadcrumbItem,
    index: number,
    content: React.ReactNode,
    className: string
  ) => React.ReactNode;
}

const INTERACTIVE_ITEM_CLASSES =
  'inline-flex items-center gap-1.5 text-muted hover:text-foreground transition-colors motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm';

export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  (
    {
      items,
      separator = <ChevronRight aria-hidden="true" className="w-3.5 h-3.5 text-muted/50" />,
      ariaLabel = 'Breadcrumb',
      renderLink,
      className,
      'aria-label': ariaLabelProp,
      ...props
    },
    ref
  ) => {
    const m = useFireSeedMotion();

    if (items.length === 0) {
      return null;
    }

    return (
      <nav
        ref={ref}
        aria-label={ariaLabelProp ?? ariaLabel}
        className={cn('flex items-center select-none', className)}
        {...props}
      >
        <ol className="flex items-center gap-1.5 flex-wrap text-xs font-medium">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            const itemContent = (
              <>
                {item.icon && (
                  <span
                    aria-hidden="true"
                    className="w-3.5 h-3.5 shrink-0 inline-flex items-center justify-center"
                  >
                    {item.icon}
                  </span>
                )}
                <span>{item.label}</span>
              </>
            );

            return (
              <li key={idx} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <span aria-hidden="true" className="shrink-0 inline-flex items-center">
                    {separator}
                  </span>
                )}

                {isLast ? (
                  <span
                    aria-current="page"
                    className="inline-flex items-center gap-1.5 text-accent font-semibold"
                  >
                    {itemContent}
                  </span>
                ) : renderLink && item.href ? (
                  renderLink(item, idx, itemContent, INTERACTIVE_ITEM_CLASSES)
                ) : item.href ? (
                  <motion.a
                    href={item.href}
                    whileTap={m.reduced ? undefined : { scale: 0.96 }}
                    transition={m.tactile}
                    onClick={(e) => {
                      if (item.onClick) {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                          e.preventDefault();
                          item.onClick();
                        }
                      }
                    }}
                    className={INTERACTIVE_ITEM_CLASSES}
                  >
                    {itemContent}
                  </motion.a>
                ) : item.onClick ? (
                  <motion.button
                    type="button"
                    whileTap={m.reduced ? undefined : { scale: 0.96 }}
                    transition={m.tactile}
                    onClick={item.onClick}
                    className={cn(INTERACTIVE_ITEM_CLASSES, 'cursor-pointer')}
                  >
                    {itemContent}
                  </motion.button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    {itemContent}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }
);

Breadcrumb.displayName = 'Breadcrumb';
