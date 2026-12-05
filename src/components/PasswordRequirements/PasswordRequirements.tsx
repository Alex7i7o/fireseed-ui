/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { defaultPasswordRules, type PasswordRule } from './passwordRules';

export interface PasswordRequirementsProps extends React.HTMLAttributes<HTMLDivElement> {
  password: string;
  passwordConfirm?: string;
  isFocused?: boolean;
  showConfirm?: boolean;
  rules?: PasswordRule[];
  title?: string;
  matchText?: string;
  mismatchText?: string;
}

export function PasswordRequirements({
  password,
  passwordConfirm,
  isFocused = false,
  showConfirm = false,
  rules = defaultPasswordRules,
  title = 'Requisitos de seguridad:',
  matchText = 'Las contraseñas coinciden',
  mismatchText = 'Las contraseñas no coinciden aún',
  className,
  ...props
}: PasswordRequirementsProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasConfirmInput = Boolean(showConfirm && passwordConfirm && passwordConfirm.length > 0);
  const matches = Boolean(showConfirm && password.length > 0 && password === passwordConfirm);
  const shouldShow = isFocused || password.length > 0 || hasConfirmInput;

  const transition = prefersReducedMotion ? { duration: 0 } : { duration: 0.2 };

  return (
    <div aria-live="polite" {...props}>
      <AnimatePresence initial={false}>
        {shouldShow && (
          <motion.div
            key="password-requirements"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={transition}
            className={cn(
              'mt-2 p-3.5 rounded-xl bg-surface-sunken border border-border text-xs space-y-2 overflow-hidden',
              className
            )}
          >
            <p className="font-semibold text-foreground/80 text-[11px] uppercase tracking-wider">
              {title}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none p-0 m-0">
              {rules.map((rule) => {
                const passed = rule.test(password);
                return (
                  <li
                    key={rule.id}
                    className={cn(
                      'flex items-center gap-1.5 transition-colors motion-reduce:transition-none',
                      passed ? 'text-success font-medium' : 'text-muted-foreground'
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-[10px]',
                        passed
                          ? 'bg-success/15 text-success'
                          : 'bg-muted/15 text-muted-foreground'
                      )}
                    >
                      {passed ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : '•'}
                    </span>
                    <span className="sr-only">{passed ? 'Cumplido: ' : 'Pendiente: '}</span>
                    <span>{rule.label}</span>
                  </li>
                );
              })}
            </ul>

            {hasConfirmInput && (
              <div
                className={cn(
                  'pt-2 mt-1 border-t border-border flex items-center gap-1.5 transition-colors motion-reduce:transition-none',
                  matches ? 'text-success font-medium' : 'text-warning'
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-[10px]',
                    matches ? 'bg-success/15 text-success' : 'bg-warning/15 text-warning'
                  )}
                >
                  {matches ? (
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  ) : (
                    <X className="w-2.5 h-2.5 stroke-[3]" />
                  )}
                </span>
                <span>{matches ? matchText : mismatchText}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
