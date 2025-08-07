import React, { useState, useEffect } from 'react'
import { FolderOpen, GitBranch, Users, BarChart3, Settings as SettingsIcon, AlertTriangle, Info } from 'lucide-react'
import { useGitRepository } from '../hooks/useGitRepository'
import RepositorySelector from '../components/RepositorySelector'
import BranchManager from '../components/BranchManager'
import CollaboratorView from '../components/CollaboratorView'
import StatsView from '../components/StatsView'
import HealthCheck from '../components/HealthCheck'
import RepositoryInfo from '../components/RepositoryInfo'
import Settings from '../components/Settings'
import Homepage from '../components/Homepage'
import ActionButtons from '../components/ActionButtons'
import { ThemeProvider } from '../contexts/ThemeContext'
import { I18nProvider, useI18n } from '../contexts/I18nContext'

type Tab = 'branches' | 'collaborators' | 'stats' | 'health' | 'repoinfo'
type GlobalTab = 'project' | 'settings'

function AppContent() {
  const { t } = useI18n()
  const [activeTab, setActiveTab] = useState<Tab>('branches')
  const [globalTab, setGlobalTab] = useState<GlobalTab>('project')
  const [isInitializing, setIsInitializing] = useState(true)
  const [isHomepage, setIsHomepage] = useState(true)
  const {
    repository,
    loading,
    error,
    loadRepository,
    refreshRepository,
    deleteBranch,
    getInactiveBranches,
    getCommitStats,
    getGitConfig,
    setGitConfig
  } = useGitRepository(null)

  // Auto-load last repository on startup
  useEffect(() => {
    const loadLastRepository = async () => {
      try {
        const lastRepo = await window.electronAPI.getLastRepository()
        if (lastRepo && lastRepo.path) {
          // Check if the directory still exists and is a git repository
          const isGitRepo = await window.electronAPI.gitIsRepository(lastRepo.path)
          if (isGitRepo) {
            loadRepository(lastRepo.path)
            setIsHomepage(false) // Enter project mode
            setActiveTab('branches') // Auto switch to branches tab when loading a repository
          }
        }
      } catch (error) {
        console.error('加载最后使用的仓库失败:', error)
      } finally {
        setIsInitializing(false)
      }
    }

    loadLastRepository()
  }, [loadRepository])

  const tabs = [
    { id: 'branches' as Tab, label: t('nav.branches'), icon: GitBranch },
    { id: 'collaborators' as Tab, label: t('nav.collaborators'), icon: Users },
    { id: 'stats' as Tab, label: t('nav.stats'), icon: BarChart3 },
    { id: 'health' as Tab, label: t('nav.health'), icon: AlertTriangle },
    { id: 'repoinfo' as Tab, label: t('nav.repoInfo'), icon: Info }
  ]

  const handleRepositorySelect = (path: string) => {
    loadRepository(path)
    setIsHomepage(false) // Exit homepage, enter project mode
    setGlobalTab('project') // Switch to project mode
    setActiveTab('branches') // Auto switch to branches tab when selecting a repository
  }

  const handleBackToHomepage = () => {
    setIsHomepage(true)
    setGlobalTab('project') // Reset to project mode
    // Clear current repository context if needed
  }

  const handleAddRepository = async () => {
    try {
      const path = await window.electronAPI.selectDirectory()
      if (path) {
        handleRepositorySelect(path)
      }
    } catch (error) {
      console.error('选择目录失败:', error)
    }
  }

  return (
    <ThemeProvider>
      <I18nProvider>
        <div className="h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBackToHomepage}
              className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <GitBranch className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              RepoKit
            </button>
            
            <div className="flex items-center gap-3">
              {!isHomepage && <ActionButtons repository={repository} />}
              <button
                onClick={() => setGlobalTab(globalTab === 'settings' ? 'project' : 'settings')}
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors"
                title={t('common.settings')}
              >
                <SettingsIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>
          </div>
        </header>

      {/* Main Content */}
      {globalTab === 'settings' ? (
        // Settings: Full width settings page
        <main className="flex-1 p-6">
          <Settings onClose={() => setGlobalTab('project')} />
        </main>
      ) : isHomepage ? (
        // Homepage: Full width project list
        <main className="flex-1 p-6">
          {(loading || isInitializing) && (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 dark:border-primary-400"></div>
              <span className="ml-2 text-gray-600 dark:text-gray-300">
                {t('common.loading')}
              </span>
            </div>
          )}

          {!loading && !isInitializing && (
            <Homepage 
              onRepositorySelect={handleRepositorySelect}
              onAddRepository={handleAddRepository}
            />
          )}
        </main>
      ) : (
        // Project mode: Sidebar + content
        <div className="flex-1 flex h-0">
          {/* Sidebar - Fixed height */}
          <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col h-full">
            {/* Sidebar Content - Scrollable */}
            <div className="flex-1 flex flex-col p-4 min-h-0">
              {/* Current Repository Info */}
              {repository && (
                <div className="mb-6 flex-shrink-0">
                  <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">{t('repository.currentRepo')}</h2>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white truncate" title={repository.path}>
                    {repository.name}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 truncate" title={repository.path}>
                    {repository.path}
                  </div>
                </div>
              )}

              {/* Navigation - Scrollable if needed */}
              <nav className="space-y-1 flex-1 min-h-0 overflow-y-auto">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {tab.label}
                    </button>
                  )
                })}
              </nav>
            </div>
            
            {/* Sidebar Bottom Controls - Fixed at bottom */}
            <div className="flex-shrink-0 p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <RepositorySelector onRepositorySelect={handleRepositorySelect} />
            </div>
          </aside>

          {/* Content Area - Independent scrolling */}
          <main className="flex-1 bg-gray-50 dark:bg-gray-900 h-full overflow-y-auto">
            <div className="p-6">
            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <div className="flex items-center gap-2 text-red-700 dark:text-red-400">
                  <AlertTriangle className="h-5 w-5" />
                  <span className="font-medium">{t('common.error')}</span>
                </div>
                <div className="text-red-600 dark:text-red-400 mt-1">{error}</div>
              </div>
            )}

            {(loading || isInitializing) && (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 dark:border-primary-400"></div>
                <span className="ml-2 text-gray-600 dark:text-gray-300">
                  {t('common.loading')}
                </span>
              </div>
            )}

            {!repository && !loading && !isInitializing && (
              <div className="text-center py-12">
                <FolderOpen className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">{t('repository.selectRepo')}</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {t('repository.selectRepoDesc')}
                </p>
              </div>
            )}

            {repository && !loading && !isInitializing && (
              <>
                {activeTab === 'branches' && (
                  <BranchManager
                    repository={repository}
                    onRefresh={refreshRepository}
                    onDeleteBranch={deleteBranch}
                    onGetInactiveBranches={getInactiveBranches}
                  />
                )}
                
                {activeTab === 'collaborators' && (
                  <CollaboratorView repository={repository} />
                )}
                
                {activeTab === 'stats' && (
                  <StatsView
                    repository={repository}
                    onGetCommitStats={getCommitStats}
                  />
                )}
                
                {activeTab === 'health' && (
                  <HealthCheck repository={repository} onRefresh={refreshRepository} />
                )}
                
                {activeTab === 'repoinfo' && (
                  <RepositoryInfo
                    repository={repository}
                    onGetGitConfig={getGitConfig}
                    onSetGitConfig={setGitConfig}
                  />
                )}
              </>
            )}
            </div>
          </main>
        </div>
      )}
        </div>
      </I18nProvider>
    </ThemeProvider>
  )
}

function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <AppContent />
      </I18nProvider>
    </ThemeProvider>
  )
}

export default App