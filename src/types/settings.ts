export type ContrastMode = 'normal' | 'high';

export type AccessibilitySettings = {
  fontSize: number;
  contrast: ContrastMode;
};

export const DEFAULT_SETTINGS: AccessibilitySettings = {
  fontSize: 18,
  contrast: 'normal',
};

export const MIN_FONT_SIZE = 12;
export const MAX_FONT_SIZE = 32;
