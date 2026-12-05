/* Developed by FireSeed - Fueling Innovation */
import { createContext, useContext } from 'react';

export interface RadioGroupContextType {
  name: string;
  value?: string;
  onChange?: (val: string) => void;
  disabled?: boolean;
  enableHaptics?: boolean;
}

export const RadioGroupContext = createContext<RadioGroupContextType | null>(null);

export function useRadioGroup() {
  return useContext(RadioGroupContext);
}
