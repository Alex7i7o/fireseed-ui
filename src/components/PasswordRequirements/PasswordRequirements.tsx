/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useFireSeedMotion } from '../Provider';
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
  const m = useFireSeedMotion();
  const hasConfirmInput = Boolean(showConfirm && passwordConfirm && passwordConfirm.length > 0);
  const matches = Boolean(showConfirm && password.length > 0 && password === passwordConfirm);
  const shouldShow = isFocused || password.length > 0 || hasConfirmInput;

  return (
    <div aria-live="polite" {...props}>
      <AnimatePresence initial={false}>
        {shouldShow && (
          <motion.div
            key="password-requirements"
            initial={m.reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={m.reduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={m.reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={m.collapse}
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
                      {passed ? (
                        <motion.span
                          key="passed"
                          initial={m.reduced ? false : { scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={m.bouncy}
                          className="inline-flex items-center justify-center"
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </motion.span>
                      ) : (
                        '•'
                      )}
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
                    <motion.span
                      key="match"
                      initial={m.reduced ? false : { scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={m.bouncy}
                      className="inline-flex items-center justify-center"
                    >
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </motion.span>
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
