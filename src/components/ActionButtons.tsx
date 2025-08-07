import React from 'react'
import { FolderOpen, ExternalLink, Code } from 'lucide-react'
import { GitRepository } from '../types/git'

interface ActionButtonsProps {
  repository: GitRepository | null
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ repository }) => {
  const handleOpenDirectory = async () => {
    if (repository) {
      try {
        await window.electronAPI.openDirectory(repository.path)
      } catch (error) {
        console.error('打开目录失败:', error)
      }
    }
  }

  const handleOpenInCode = async () => {
    if (repository) {
      try {
        await window.electronAPI.openInCode(repository.path)
      } catch (error) {
        console.error('在VS Code中打开失败:', error)
      }
    }
  }

  const handleOpenRemote = async () => {
    if (repository?.remoteUrl) {
      try {
        const httpsUrl = repository.remoteUrl
          .replace('git@github.com:', 'https://github.com/')
          .replace('.git', '')
        await window.electronAPI.openUrl(httpsUrl)
      } catch (error) {
        console.error('打开远程仓库失败:', error)
      }
    }
  }

  if (!repository) {
    return null
  }

  return (
    <div className="flex items-center gap-2">
      {/* 在目录中打开 */}
      <button
        onClick={handleOpenDirectory}
        className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
        title="在文件管理器中打开"
      >
        <FolderOpen className="h-4 w-4 text-gray-600 dark:text-gray-300" />
      </button>

      {/* 在VS Code中打开 */}
      <button
        onClick={handleOpenInCode}
        className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
        title="在VS Code中打开"
      >
        <Code className="h-4 w-4 text-gray-600 dark:text-gray-300" />
      </button>

      {/* 打开远程仓库 */}
      {repository.remoteUrl && (
        <button
          onClick={handleOpenRemote}
          className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
          title="打开远程仓库"
        >
          <ExternalLink className="h-4 w-4 text-gray-600 dark:text-gray-300" />
        </button>
      )}
    </div>
  )
}

export default ActionButtons