import { getStoredTrayIconEnabled } from './trayIconPreference';

const DOCK_ICON_ENABLED_STORAGE_KEY = 'cardinal.dockIconEnabled';

/**
 * Reads whether the Dock icon should be shown. Before this setting existed the
 * Dock icon was hidden whenever the tray icon was on, so when nothing is stored
 * yet the value falls back to the opposite of the tray setting.
 */
export const getStoredDockIconEnabled = (): boolean => {
  try {
    const stored = window.localStorage.getItem(DOCK_ICON_ENABLED_STORAGE_KEY);
    if (stored === 'true') {
      return true;
    }
    if (stored === 'false') {
      return false;
    }
  } catch {
    // Ignore storage failures and fall back below.
  }
  return !getStoredTrayIconEnabled();
};

export const persistDockIconEnabled = (enabled: boolean): void => {
  try {
    window.localStorage.setItem(DOCK_ICON_ENABLED_STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage failures.
  }
};
