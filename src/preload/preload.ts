import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  selectDirectory: () => ipcRenderer.invoke('select-directory'),
  openUrl: (url: string) => ipcRenderer.invoke('open-url', url),
  openDirectory: (dirPath: string) => ipcRenderer.invoke('open-directory', dirPath),
  openInCode: (dirPath: string) => ipcRenderer.invoke('open-in-code', dirPath),
  
  // Git operations
  gitIsRepository: (repoPath: string) => ipcRenderer.invoke('git-is-repository', repoPath),
  gitLoadRepository: (repoPath: string) => ipcRenderer.invoke('git-load-repository', repoPath),
  gitDeleteBranch: (repoPath: string, branchName: string, force?: boolean) => 
    ipcRenderer.invoke('git-delete-branch', repoPath, branchName, force),
  gitGetInactiveBranches: (repoPath: string, days?: number) => 
    ipcRenderer.invoke('git-get-inactive-branches', repoPath, days),
  gitGetCommitStats: (repoPath: string) => 
    ipcRenderer.invoke('git-get-commit-stats', repoPath),
  gitGetConfig: (repoPath: string) => 
    ipcRenderer.invoke('git-get-config', repoPath),
  gitSetConfig: (repoPath: string, userName?: string, userEmail?: string) => 
    ipcRenderer.invoke('git-set-config', repoPath, userName, userEmail),
  
  // Repository management
  getSavedRepositories: () => ipcRenderer.invoke('get-saved-repositories'),
  removeRepository: (repoPath: string) => ipcRenderer.invoke('remove-repository', repoPath),
  getLastRepository: () => ipcRenderer.invoke('get-last-repository'),
})

declare global {
  interface Window {
    electronAPI: {
      selectDirectory: () => Promise<string | null>
      openUrl: (url: string) => Promise<void>
      openDirectory: (dirPath: string) => Promise<void>
      openInCode: (dirPath: string) => Promise<void>
      gitIsRepository: (repoPath: string) => Promise<boolean>
      gitLoadRepository: (repoPath: string) => Promise<any>
      gitDeleteBranch: (repoPath: string, branchName: string, force?: boolean) => Promise<boolean>
      gitGetInactiveBranches: (repoPath: string, days?: number) => Promise<any[]>
      gitGetCommitStats: (repoPath: string) => Promise<any[]>
      gitGetConfig: (repoPath: string) => Promise<any>
      gitSetConfig: (repoPath: string, userName?: string, userEmail?: string) => Promise<boolean>
      getSavedRepositories: () => Promise<any[]>
      removeRepository: (repoPath: string) => Promise<boolean>
      getLastRepository: () => Promise<any | null>
    }
  }
}