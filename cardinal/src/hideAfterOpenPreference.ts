const HIDE_AFTER_OPEN_STORAGE_KEY = 'cardinal.hideAfterOpen';

export const getStoredHideAfterOpen = (): boolean => {
  try {
    return window.localStorage.getItem(HIDE_AFTER_OPEN_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
};

export const persistHideAfterOpen = (enabled: boolean): void => {
  try {
    if (enabled) {
      window.localStorage.setItem(HIDE_AFTER_OPEN_STORAGE_KEY, 'true');
    } else {
      window.localStorage.removeItem(HIDE_AFTER_OPEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage failures.
  }
};
