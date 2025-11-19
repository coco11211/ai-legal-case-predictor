import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  selectFile: () => ipcRenderer.invoke('select-file'),
  saveFile: (defaultPath: string) => ipcRenderer.invoke('save-file', defaultPath),
  readFile: (filePath: string) => ipcRenderer.invoke('read-file', filePath),
  writeFile: (filePath: string, data: string) => ipcRenderer.invoke('write-file', filePath, data),
  getBackendUrl: () => ipcRenderer.invoke('get-backend-url'),
});

export {};
