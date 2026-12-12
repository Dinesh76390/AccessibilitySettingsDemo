import type { ContrastMode } from '../types/settings';

export type AppPalette = {
  background: string;
  surface: string;
  text: string;
  muted: string;
  primary: string;
  border: string;
  selected: string;
  success: string;
  danger: string;
};

const NORMAL: AppPalette = {
  background: '#F4F6FA',
  surface: '#FFFFFF',
  text: '#182230',
  muted: '#596579',
  primary: '#2457C5',
  border: '#D9E0EA',
  selected: '#E7EEFF',
  success: '#167347',
  danger: '#B42318',
};

const HIGH: AppPalette = {
  background: '#000000',
  surface: '#101010',
  text: '#FFFFFF',
  muted: '#F0F0F0',
  primary: '#FFEB00',
  border: '#FFFFFF',
  selected: '#292500',
  success: '#75FF9A',
  danger: '#FF8A80',
};

export function getPalette(mode: ContrastMode): AppPalette {
  return mode === 'high' ? HIGH : NORMAL;
}
