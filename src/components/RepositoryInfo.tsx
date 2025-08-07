import React, { useState, useEffect } from 'react'
import { Info, User, Mail, Folder, GitBranch, Globe, ExternalLink, Copy, CheckCircle, Edit3, Save, X } from 'lucide-react'
import { GitRepository, GitConfig } from '../types/git'
import { useI18n } from '../contexts/I18nContext'

interface RepositoryInfoProps {
  repository: GitRepository
  onGetGitConfig: () => Promise<GitConfig | null>
  onSetGitConfig: (userName?: string, userEmail?: string) => Promise<boolean>
}

const RepositoryInfo: React.FC<RepositoryInfoProps> = ({ repository, onGetGitConfig, onSetGitConfig }) => {
  const { t } = useI18n()
  const [gitConfig, setGitConfig] = useState<GitConfig | null>(null)
  const [loading, setLoading] = useState(true)
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editValues, setEditValues] = useState({ userName: '', userEmail: '' })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const loadGitConfig = async () => {
      setLoading(true)
      try {
        const config = await onGetGitConfig()
        setGitConfig(config)
      } finally {
        setLoading(false)
      }
    }
    
    loadGitConfig()
  }, [onGetGitConfig])

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const openRemoteUrl = () => {
    if (repository.remoteUrl) {
      const httpsUrl = repository.remoteUrl
        .replace('git@github.com:', 'https://github.com/')
        .replace('.git', '')
      
      window.electronAPI.openUrl(httpsUrl)
    }
  }

  const formatUrl = (url: string) => {
    if (!url) return ''
    return url
      .replace('git@github.com:', 'https://github.com/')
      .replace('.git', '')
  }

  const handleEditClick = () => {
    setEditValues({
      userName: gitConfig?.userName || '',
      userEmail: gitConfig?.userEmail || ''
    })
    setIsEditing(true)
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditValues({ userName: '', userEmail: '' })
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const success = await onSetGitConfig(editValues.userName, editValues.userEmail)
      if (success) {
        // Refresh the config after successful save
        const newConfig = await onGetGitConfig()
        setGitConfig(newConfig)
        setIsEditing(false)
        setEditValues({ userName: '', userEmail: '' })
      } else {
        alert('保存Git配置失败')
      }
    } catch (error) {
      console.error('Error saving git config:', error)
      alert('保存Git配置时发生错误')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{t('nav.repoInfo')}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {t('repository.selectRepoDesc')}
          </p>
        </div>
      </div>

      {/* Repository Basic Info */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Info className="h-5 w-5" />
          {t('nav.repoInfo')}
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">{t('repository.repoName')}</label>
              <div className="flex items-center gap-2 mt-1">
                <div className="text-gray-900 font-mono bg-gray-50 px-3 py-2 rounded border flex-1 min-w-0">
                  <span className="truncate block">{repository.name}</span>
                </div>
                <button
                  onClick={() => copyToClipboard(repository.name, 'name')}
                  className="p-2 text-gray-500 hover:text-gray-700 transition-colors flex-shrink-0"
                  title={t('repository.copyName')}
                >
                  {copiedField === 'name' ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">{t('repository.localPath')}</label>
              <div className="flex items-center gap-2 mt-1">
                <div className="text-gray-900 font-mono bg-gray-50 px-3 py-2 rounded border flex-1 text-sm min-w-0">
                  <span className="truncate block" title={repository.path}>{repository.path}</span>
                </div>
                <button
                  onClick={() => copyToClipboard(repository.path, 'path')}
                  className="p-2 text-gray-500 hover:text-gray-700 transition-colors flex-shrink-0"
                  title={t('repository.copyPath')}
                >
                  {copiedField === 'path' ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">{t('repository.currentBranch')}</label>
              <div className="flex items-center gap-2 mt-1">
                <GitBranch className="h-4 w-4 text-primary-600" />
                <span className="text-gray-900 font-medium">
                  {repository.currentBranch || t('common.unknown')}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">{t('repository.remoteUrl')}</label>
              <div className="mt-1">
                {repository.remoteUrl ? (
                  <div className="flex items-center gap-2">
                    <div className="text-gray-900 font-mono bg-gray-50 px-3 py-2 rounded border flex-1 text-sm min-w-0">
                      <span className="truncate block" title={formatUrl(repository.remoteUrl)}>{formatUrl(repository.remoteUrl)}</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(repository.remoteUrl!, 'remote')}
                      className="p-2 text-gray-500 hover:text-gray-700 transition-colors flex-shrink-0"
                      title={t('repository.copyUrl')}
                    >
                      {copiedField === 'remote' ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      onClick={openRemoteUrl}
                      className="p-2 text-gray-500 hover:text-gray-700 transition-colors flex-shrink-0"
                      title={t('repository.openRemote')}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div className="text-gray-500 bg-gray-50 px-3 py-2 rounded border">
                    {t('repository.noRemoteUrl')}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">{t('repository.stats')}</label>
              <div className="grid grid-cols-2 gap-2 sm:gap-4 mt-2">
                <div className="text-center p-2 bg-gray-50 rounded border">
                  <div className="text-base sm:text-lg font-bold text-gray-900">{repository.branches.length}</div>
                  <div className="text-xs text-gray-500">{t('repository.branchCount')}</div>
                </div>
                <div className="text-center p-2 bg-gray-50 rounded border">
                  <div className="text-base sm:text-lg font-bold text-gray-900">{repository.totalCommits}</div>
                  <div className="text-xs text-gray-500">{t('repository.commitCount')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Git Configuration */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white flex items-center gap-2">
            <GitBranch className="h-5 w-5" />
            {t('git.gitConfig')}
          </h3>
          
          {!loading && gitConfig && !isEditing && (
            <button
              onClick={handleEditClick}
              className="btn-secondary flex items-center gap-2"
            >
              <Edit3 className="h-4 w-4" />
              {t('git.edit')}
            </button>
          )}

          {isEditing && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleCancelEdit}
                className="btn-secondary flex items-center gap-2"
              >
                <X className="h-4 w-4" />
                {t('common.cancel')}
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="btn-primary flex items-center gap-2"
              >
                {isSaving ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {isSaving ? t('common.saving') : t('common.save')}
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-24">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
            <span className="ml-2 text-gray-600">{t('common.loading')}</span>
          </div>
        ) : gitConfig ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-2">
                <User className="h-4 w-4" />
                {t('git.username')}
              </label>
              <div className="flex items-center gap-2 mt-1">
                {isEditing ? (
                  <input
                    type="text"
                    value={editValues.userName}
                    onChange={(e) => setEditValues(prev => ({ ...prev, userName: e.target.value }))}
                    placeholder={t('git.enterUsername')}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                ) : (
                  <>
                    <div className="text-gray-900 bg-gray-50 px-3 py-2 rounded border flex-1 min-w-0">
                      <span className="truncate block">{gitConfig.userName || t('git.notSet')}</span>
                    </div>
                    {gitConfig.userName && (
                      <button
                        onClick={() => copyToClipboard(gitConfig.userName!, 'username')}
                        className="p-2 text-gray-500 hover:text-gray-700 transition-colors flex-shrink-0"
                        title={t('git.copyUsername')}
                      >
                        {copiedField === 'username' ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-2">
                <Mail className="h-4 w-4" />
                {t('git.email')}
              </label>
              <div className="flex items-center gap-2 mt-1">
                {isEditing ? (
                  <input
                    type="email"
                    value={editValues.userEmail}
                    onChange={(e) => setEditValues(prev => ({ ...prev, userEmail: e.target.value }))}
                    placeholder={t('git.enterEmail')}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                ) : (
                  <>
                    <div className="text-gray-900 bg-gray-50 px-3 py-2 rounded border flex-1 min-w-0">
                      <span className="truncate block">{gitConfig.userEmail || t('git.notSet')}</span>
                    </div>
                    {gitConfig.userEmail && (
                      <button
                        onClick={() => copyToClipboard(gitConfig.userEmail!, 'email')}
                        className="p-2 text-gray-500 hover:text-gray-700 transition-colors flex-shrink-0"
                        title={t('git.copyEmail')}
                      >
                        {copiedField === 'email' ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            {t('errors.getGitConfigFailed')}
          </div>
        )}

        {isEditing && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-700">
              <strong>{t('common.info')}:</strong> {t('git.editTip')}
            </p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">{t('repository.quickActions')}</h3>
        
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          {repository.remoteUrl && (
            <button
              onClick={openRemoteUrl}
              className="btn-primary flex items-center gap-2"
            >
              <Globe className="h-4 w-4" />
              {t('repository.openRemote')}
            </button>
          )}
          
          <button
            onClick={() => copyToClipboard(repository.path, 'path-action')}
            className="btn-secondary flex items-center gap-2"
          >
            {copiedField === 'path-action' ? (
              <CheckCircle className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {t('repository.copyRepoPath')}
          </button>
          
          {repository.remoteUrl && (
            <button
              onClick={() => copyToClipboard(repository.remoteUrl!, 'remote-action')}
              className="btn-secondary flex items-center gap-2"
            >
              {copiedField === 'remote-action' ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {t('repository.copyRemoteUrl')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default RepositoryInfo