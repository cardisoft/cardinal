import { beforeEach, describe, expect, it } from 'vitest';
import { getStoredHideAfterOpen, persistHideAfterOpen } from './hideAfterOpenPreference';

describe('hideAfterOpenPreference', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('defaults to false', () => {
    expect(getStoredHideAfterOpen()).toBe(false);
  });

  it('persists and clears the preference', () => {
    persistHideAfterOpen(true);
    expect(getStoredHideAfterOpen()).toBe(true);
    persistHideAfterOpen(false);
    expect(getStoredHideAfterOpen()).toBe(false);
  });
});
