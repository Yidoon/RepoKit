import React from 'react'
import { FolderOpen } from 'lucide-react'
import { useI18n } from '../contexts/I18nContext'

interface RepositorySelectorProps {
  onRepositorySelect: (path: string) => void
}

const RepositorySelector: React.FC<RepositorySelectorProps> = ({ onRepositorySelect }) => {
  const { t } = useI18n()

  const handleSelectRepository = async () => {
    try {
      const path = await window.electronAPI.selectDirectory()
      if (path) {
        onRepositorySelect(path)
      }
    } catch (error) {
      console.error('Failed to select directory:', error)
    }
  }

  return (
    <button
      onClick={handleSelectRepository}
      className="btn-primary flex items-center gap-2 w-full justify-center text-sm"
    >
      <FolderOpen className="h-4 w-4" />
      {t('actions.selectRepo')}
    </button>
  )
}

export default RepositorySelector