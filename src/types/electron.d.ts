export interface IElectronAPI {
  selectFile: () => Promise<string | null>;
  saveFile: (defaultPath: string) => Promise<string | null>;
  readFile: (filePath: string) => Promise<{ success: boolean; data?: string; error?: string }>;
  writeFile: (filePath: string, data: string) => Promise<{ success: boolean; error?: string }>;
  getBackendUrl: () => Promise<string>;
}

declare global {
  interface Window {
    electron: IElectronAPI;
  }
}
