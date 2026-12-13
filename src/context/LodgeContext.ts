import { createContext, useContext } from 'react';
import type { Lodge } from '../content/lodges';

export interface LodgeSiteValue {
  lodge: Lodge;
  base: string;
}

export const LodgeContext = createContext<LodgeSiteValue | null>(null);

export function useLodgeSite(): LodgeSiteValue {
  const value = useContext(LodgeContext);
  if (!value) throw new Error('useLodgeSite must be used inside a lodge site');
  return value;
}

export function useLodgeSiteOptional(): LodgeSiteValue | null {
  return useContext(LodgeContext);
}
