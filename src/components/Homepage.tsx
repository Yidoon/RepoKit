import React, { useState, useEffect } from 'react'
import { 
  FolderOpen, 
  GitBranch, 
  Users, 
  Clock, 
  ExternalLink, 
  X, 
  Folder,
  Plus,
  RefreshCw
} from 'lucide-react'
import { useI18n } from '../contexts/I18nContext'

interface SavedRepository {
  path: string
  name: string
  lastAccessed: string
}

interface HomepageProps {
  onRepositorySelect: (path: string) => void
  onAddRepository: () => void
}

const Homepage: React.FC<HomepageProps> = ({ onRepositorySelect, onAddRepository }) => {
  const { t } = useI18n()
  const [savedRepositories, setSavedRepositories] = useState<SavedRepository[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSavedRepositories()
  }, [])

  const loadSavedRepositories = async () => {
    setLoading(true)
    try {
      const repos = await window.electronAPI.getSavedRepositories()
      setSavedRepositories(repos)
    } catch (error) {
      console.error('Failed to load saved repositories:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveRepository = async (repoPath: string) => {
    if (confirm(t('actions.removeFromList') + '?')) {
      try {
        await window.electronAPI.removeRepository(repoPath)
        await loadSavedRepositories()
      } catch (error) {
        console.error('Failed to remove repository:', error)
      }
    }
  }

  const formatLastAccessed = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = now.getTime() - date.getTime()
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60))

    if (diffDays === 0) {
      if (diffHours === 0) return t('homepage.justNow')
      return t('homepage.hoursAgo', { hours: diffHours })
    } else if (diffDays === 1) {
      return t('homepage.yesterday')
    } else if (diffDays < 7) {
      return t('homepage.daysAgo', { days: diffDays })
    } else {
      return t('homepage.usedOn', { date: date.toLocaleDateString() })
    }
  }

  const handleRefresh = async () => {
    await loadSavedRepositories()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 dark:border-primary-400"></div>
        <span className="ml-2 text-gray-600 dark:text-gray-300">{t('homepage.loadingProjects')}</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('homepage.title')}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            {savedRepositories.length > 0 
              ? t('homepage.projectCount', { count: savedRepositories.length })
              : t('homepage.noProjectsAction')
            }
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            className="btn-secondary flex items-center gap-2"
            title={t('homepage.refreshList')}
          >
            <RefreshCw className="h-4 w-4" />
            {t('common.refresh')}
          </button>
          
          <button
            onClick={onAddRepository}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            {t('actions.addProject')}
          </button>
        </div>
      </div>

      {/* Repository List */}
      {savedRepositories.length === 0 ? (
        <div className="card">
          <div className="text-center py-12">
            <FolderOpen className="mx-auto h-16 w-16 text-gray-400 dark:text-gray-500" />
            <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">{t('homepage.noProjects')}</h3>
            <p className="mt-2 text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
              {t('homepage.noProjectsDesc')}
            </p>
            <button
              onClick={onAddRepository}
              className="mt-4 btn-primary flex items-center gap-2 mx-auto"
            >
              <FolderOpen className="h-4 w-4" />
              {t('homepage.selectGitProject')}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedRepositories.map((repo) => (
            <div
              key={repo.path}
              className="card hover:shadow-md dark:hover:shadow-xl transition-shadow cursor-pointer group"
              onClick={() => onRepositorySelect(repo.path)}
            >
              {/* Repository Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Folder className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white truncate" title={repo.name}>
                      {repo.name}
                    </h3>
                  </div>
                </div>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleRemoveRepository(repo.path)
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 transition-all"
                  title={t('actions.removeFromList')}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Repository Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Folder className="h-4 w-4" />
                  <span className="truncate" title={repo.path}>
                    {repo.path}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Clock className="h-4 w-4" />
                  <span>{formatLastAccessed(repo.lastAccessed)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <GitBranch className="h-3 w-3" />
                    {t('nav.branches')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {t('nav.collaborators')}
                  </span>
                </div>
                
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Stats */}
      {savedRepositories.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">{t('nav.stats')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-primary-50 rounded-lg">
              <div className="text-2xl font-bold text-primary-600">
                {savedRepositories.length}
              </div>
              <div className="text-sm text-primary-700 mt-1">{t('homepage.title')}</div>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {savedRepositories.filter(repo => {
                  const date = new Date(repo.lastAccessed)
                  const daysDiff = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24))
                  return daysDiff <= 7
                }).length}
              </div>
              <div className="text-sm text-green-700 mt-1">{t('collaborators.last30Days')}</div>
            </div>
            
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {savedRepositories.length > 0 ? new Date(savedRepositories[0].lastAccessed).toLocaleDateString() : '--'}
              </div>
              <div className="text-sm text-blue-700 mt-1">{t('homepage.lastUsed')}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Homepage