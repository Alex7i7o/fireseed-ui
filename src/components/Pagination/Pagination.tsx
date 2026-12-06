/* Developed by FireSeed - Fueling Innovation */
import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { useFireSeedMotion } from '../Provider';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export interface PaginationLabels {
  navigation?: string;
  previous?: string;
  next?: string;
  page?: (page: number) => string;
}

export interface PaginationProps extends React.HTMLAttributes<HTMLElement> {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  enableHaptics?: boolean;
  labels?: PaginationLabels;
}

const DEFAULT_LABELS: Required<PaginationLabels> = {
  navigation: 'Paginación',
  previous: 'Página anterior',
  next: 'Página siguiente',
  page: (page: number) => `Ir a la página ${page}`
};

export const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  (
    {
      currentPage,
      totalPages,
      onPageChange,
      siblingCount = 1,
      className,
      enableHaptics = true,
      labels,
      'aria-label': ariaLabelProp,
      ...props
    },
    ref
  ) => {
    const m = useFireSeedMotion();
    const paginationId = useId();

    const resolvedLabels = {
      navigation: labels?.navigation ?? DEFAULT_LABELS.navigation,
      previous: labels?.previous ?? DEFAULT_LABELS.previous,
      next: labels?.next ?? DEFAULT_LABELS.next,
      page: labels?.page ?? DEFAULT_LABELS.page
    };

    const handlePage = (page: number) => {
      if (page < 1 || page > totalPages || page === currentPage) return;
      if (enableHaptics) haptics.light();
      onPageChange(page);
    };

    // Algoritmo de cálculo de rango con elipsis
    const paginationRange = React.useMemo<Array<number | 'dots-left' | 'dots-right'>>(() => {
      if (totalPages <= 0) return [];

      const safeSiblings = Math.max(0, Math.floor(siblingCount));
      const safeCurrent = Math.min(Math.max(1, currentPage), totalPages);
      const totalPageNumbers = 2 * safeSiblings + 5;

      if (totalPageNumbers >= totalPages) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
      }

      const leftSiblingIndex = Math.max(safeCurrent - safeSiblings, 1);
      const rightSiblingIndex = Math.min(safeCurrent + safeSiblings, totalPages);

      const shouldShowLeftDots = leftSiblingIndex > 2;
      const shouldShowRightDots = rightSiblingIndex < totalPages - 2;

      const firstPageIndex = 1;
      const lastPageIndex = totalPages;

      if (!shouldShowLeftDots && shouldShowRightDots) {
        const leftItemCount = 3 + 2 * safeSiblings;
        const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
        return [...leftRange, 'dots-right', totalPages];
      }

      if (shouldShowLeftDots && !shouldShowRightDots) {
        const rightItemCount = 3 + 2 * safeSiblings;
        const rightRange = Array.from(
          { length: rightItemCount },
          (_, i) => totalPages - rightItemCount + i + 1
        );
        return [firstPageIndex, 'dots-left', ...rightRange];
      }

      const middleRange = Array.from(
        { length: rightSiblingIndex - leftSiblingIndex + 1 },
        (_, i) => leftSiblingIndex + i
      );
      return [firstPageIndex, 'dots-left', ...middleRange, 'dots-right', lastPageIndex];
    }, [totalPages, siblingCount, currentPage]);

    if (totalPages <= 1) return null;

    const isFirstPage = currentPage <= 1;
    const isLastPage = currentPage >= totalPages;

    const navButtonClasses =
      'w-9 h-9 rounded-xl flex items-center justify-center text-xs font-semibold transition-colors motion-reduce:transition-none cursor-pointer border bg-primary border-border text-foreground hover:border-border-hover hover:bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:bg-primary';

    return (
      <nav
        ref={ref}
        aria-label={ariaLabelProp ?? resolvedLabels.navigation}
        className={cn('flex items-center justify-center gap-1.5 select-none', className)}
        {...props}
      >
        {/* Botón Anterior */}
        <motion.button
          type="button"
          whileTap={isFirstPage || m.reduced ? undefined : { scale: 0.92 }}
          transition={m.tactile}
          onClick={() => handlePage(currentPage - 1)}
          disabled={isFirstPage}
          aria-label={resolvedLabels.previous}
          className={navButtonClasses}
        >
          <ChevronLeft aria-hidden="true" className="w-4 h-4" />
        </motion.button>

        {/* Páginas y Puntos */}
        {paginationRange.map((pageNumber, idx) => {
          if (typeof pageNumber === 'string') {
            return (
              <span
                key={`${pageNumber}-${idx}`}
                aria-hidden="true"
                className="w-8 h-9 flex items-center justify-center text-muted/50"
              >
                <MoreHorizontal aria-hidden="true" className="w-4 h-4" />
              </span>
            );
          }

          const isCurrent = pageNumber === currentPage;

          return (
            <motion.button
              key={pageNumber}
              type="button"
              whileTap={m.reduced ? undefined : { scale: 0.92 }}
              transition={m.tactile}
              onClick={() => handlePage(pageNumber)}
              aria-current={isCurrent ? 'page' : undefined}
              aria-label={resolvedLabels.page(pageNumber)}
              className={cn(
                'relative z-0 min-w-[36px] h-9 px-2 rounded-xl flex items-center justify-center text-xs font-mono font-bold transition-colors motion-reduce:transition-none cursor-pointer border focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                isCurrent
                  ? 'border-accent text-accent-foreground'
                  : 'bg-primary border-border text-foreground hover:border-border-hover hover:bg-card'
              )}
            >
              {isCurrent && (
                <motion.span
                  layoutId={m.reduced ? undefined : `pagination-active-${paginationId}`}
                  transition={m.snappy}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-xl bg-accent shadow-glow -z-10"
                />
              )}
              {pageNumber}
            </motion.button>
          );
        })}

        {/* Botón Siguiente */}
        <motion.button
          type="button"
          whileTap={isLastPage || m.reduced ? undefined : { scale: 0.92 }}
          transition={m.tactile}
          onClick={() => handlePage(currentPage + 1)}
          disabled={isLastPage}
          aria-label={resolvedLabels.next}
          className={navButtonClasses}
        >
          <ChevronRight aria-hidden="true" className="w-4 h-4" />
        </motion.button>
      </nav>
    );
  }
);

Pagination.displayName = 'Pagination';
