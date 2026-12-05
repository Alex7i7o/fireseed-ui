/* Developed by FireSeed - Fueling Innovation */
import { createContext, useContext } from 'react';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';
export type AvatarShape = 'circle' | 'rounded';

export interface AvatarGroupContextValue {
  size?: AvatarSize;
  shape?: AvatarShape;
}

export const AvatarGroupContext = createContext<AvatarGroupContextValue | null>(null);

export function useAvatarGroup() {
  return useContext(AvatarGroupContext);
}
