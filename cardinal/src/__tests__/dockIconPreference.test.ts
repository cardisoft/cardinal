import { beforeEach, describe, expect, it } from 'vitest';
import { getStoredDockIconEnabled, persistDockIconEnabled } from '../dockIconPreference';
import { persistTrayIconEnabled } from '../trayIconPreference';

describe('dockIconPreference', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('shows the Dock icon by default', () => {
    expect(getStoredDockIconEnabled()).toBe(true);
  });

  it('keeps the old behavior for users who already enabled the tray icon', () => {
    persistTrayIconEnabled(true);
    expect(getStoredDockIconEnabled()).toBe(false);
  });

  it('prefers the stored Dock setting over the tray fallback', () => {
    persistTrayIconEnabled(true);
    persistDockIconEnabled(true);
    expect(getStoredDockIconEnabled()).toBe(true);

    persistTrayIconEnabled(false);
    persistDockIconEnabled(false);
    expect(getStoredDockIconEnabled()).toBe(false);
  });
});
