const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopApp', {
  checkRetirement: () => ipcRenderer.invoke('retirement:check'),
  emailRetirement: () => ipcRenderer.invoke('retirement:email'),
  getMetadata: () => ipcRenderer.invoke('app:get-metadata'),
  listDisplays: () => ipcRenderer.invoke('app:list-displays'),
  applyWindowPreferences: (preferences) => ipcRenderer.invoke('window:apply-preferences', preferences),
  openInBrowser: () => ipcRenderer.invoke('app:open-in-browser'),
  openExternalUrl: (url) => ipcRenderer.invoke('app:open-external-url', url),
  openFeatureRequest: () => ipcRenderer.invoke('app:open-feature-request'),
  clearLocalData: () => ipcRenderer.invoke('app:clear-local-data'),
  getUpdateStatus: () => ipcRenderer.invoke('updates:get-status'),
  checkForUpdates: () => ipcRenderer.invoke('updates:check'),
  refreshUpdateConfig: () => ipcRenderer.invoke('updates:refresh-config'),
  skipUpdateVersion: (version) => ipcRenderer.invoke('updates:skip', version),
  installUpdate: () => ipcRenderer.invoke('updates:install'),
});
