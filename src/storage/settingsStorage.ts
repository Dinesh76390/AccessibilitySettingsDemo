import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  AccessibilitySettings,
  DEFAULT_SETTINGS,
  MAX_FONT_SIZE,
  MIN_FONT_SIZE,
} from '../types/settings';

const STORAGE_KEY = '@accessibility-settings-demo/preferences-v1';

function isValidSettings(value: unknown): value is AccessibilitySettings {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.fontSize === 'number' &&
    Number.isInteger(candidate.fontSize) &&
    candidate.fontSize >= MIN_FONT_SIZE &&
    candidate.fontSize <= MAX_FONT_SIZE &&
    (candidate.contrast === 'normal' || candidate.contrast === 'high')
  );
}

export async function loadSettings(): Promise<AccessibilitySettings> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed: unknown = JSON.parse(raw);
    return isValidSettings(parsed) ? parsed : DEFAULT_SETTINGS;
  } catch {
    // A missing or damaged local value must never prevent the app from opening.
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(settings: AccessibilitySettings): Promise<void> {
  if (!isValidSettings(settings)) {
    throw new Error('The settings are invalid. Choose a font size from 12 to 32.');
  }
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export async function clearSettings(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}
