import { invoke } from '@tauri-apps/api/core';

export async function setDockIconVisible(visible: boolean): Promise<void> {
  await invoke('set_dock_icon_visible', { visible }).catch((error) => {
    console.error('Failed to update Dock icon visibility', error);
  });
}
