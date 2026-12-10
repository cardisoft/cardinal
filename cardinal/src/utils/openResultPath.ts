import { invoke } from '@tauri-apps/api/core';
import { getStoredHideAfterOpen } from '../hideAfterOpenPreference';

export const openResultPath = (path: string | null | undefined): void => {
  if (!path) {
    return;
  }

  const hideAfterOpen = getStoredHideAfterOpen();
  void Promise.resolve(invoke('open_path', { path })).then(() => {
    if (hideAfterOpen) {
      void invoke('hide_main_window');
    }
  });
};
