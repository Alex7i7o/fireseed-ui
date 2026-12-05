/* Developed by FireSeed - Fueling Innovation */

export interface PasswordRule {
  id: string;
  label: string;
  test: (password: string) => boolean;
}

export const defaultPasswordRules: PasswordRule[] = [
  { id: 'length', label: 'Mínimo 8 caracteres', test: (pwd) => pwd.length >= 8 },
  { id: 'uppercase', label: 'Al menos una mayúscula', test: (pwd) => /[A-Z]/.test(pwd) },
  { id: 'number', label: 'Al menos un número', test: (pwd) => /[0-9]/.test(pwd) },
  { id: 'special', label: 'Carácter especial (!@#$...)', test: (pwd) => /[^A-Za-z0-9]/.test(pwd) }
];
