import React, { useState, useEffect } from 'react'
import { GitBranch, Trash2, RefreshCw, Clock, Zap } from 'lucide-react'
import { GitRepository, GitBranch as GitBranchType } from '../types/git'
import BranchDeleteModal from './BranchDeleteModal'
import { useI18n } from '../contexts/I18nContext'

interface BranchManagerProps {
  repository: GitRepository
  onRefresh: () => void
  onDeleteBranch: (branchName: string, force?: boolean) => Promise<boolean>
  onGetInactiveBranches: (days?: number) => Promise<GitBranchType[]>
}

const BranchManager: React.FC<BranchManagerProps> = ({
  repository,
  onRefresh,
  onDeleteBranch,
  onGetInactiveBranches
}) => {
  const { t } = useI18n()
  const [inactiveBranches, setInactiveBranches] = useState<GitBranchType[]>([])
  const [showInactiveOnly, setShowInactiveOnly] = useState(false)
  const [inactiveDays, setInactiveDays] = useState(30)
  const [isDeleting, setIsDeleting] = useState<string | null>(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  useEffect(() => {
    const loadInactiveBranches = async () => {
      const inactive = await onGetInactiveBranches(inactiveDays)
      setInactiveBranches(inactive)
    }
    
    loadInactiveBranches()
  }, [inactiveDays, onGetInactiveBranches])

  const handleDeleteBranch = async (branchName: string, force: boolean = false) => {
    if (confirm(`确定要删除分支 "${branchName}" 吗？${force ? '这是强制删除操作。' : ''}`)) {
      setIsDeleting(branchName)
      const success = await onDeleteBranch(branchName, force)
      
      if (success) {
        // Refresh inactive branches after deletion
        const inactive = await onGetInactiveBranches(inactiveDays)
        setInactiveBranches(inactive)
      }
      
      setIsDeleting(null)
    }
  }


  const handleBatchDeleteBranches = async (branchNames: string[]) => {
    let deletedCount = 0
    let failedBranches = []
    
    for (const branchName of branchNames) {
      try {
        const success = await onDeleteBranch(branchName, false)
        if (success) {
          deletedCount++
        } else {
          failedBranches.push(branchName)
        }
      } catch (error) {
        failedBranches.push(branchName)
      }
    }
    
    let message = `成功删除 ${deletedCount} 个分支`
    if (failedBranches.length > 0) {
      message += `，${failedBranches.length} 个分支删除失败：\n${failedBranches.join('\n')}`
    }
    
    alert(message)
    
    // Refresh data after batch deletion
    onRefresh()
    const inactive = await onGetInactiveBranches(inactiveDays)
    setInactiveBranches(inactive)
  }


  const formatDate = (date: Date | null) => {
    if (!date) return t('common.unknown')
    return date.toLocaleDateString()
  }

  const getDaysAgo = (date: Date | null) => {
    if (!date) return null
    const now = new Date()
    const diffTime = now.getTime() - date.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const displayBranches = showInactiveOnly 
    ? inactiveBranches 
    : repository.branches

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{t('branches.title')}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {t('branches.totalBranches', { count: repository.branches.length })}
            {inactiveBranches.length > 0 && (
              <span className="text-orange-600">
                {t('branches.inactiveBranches', { count: inactiveBranches.length, days: inactiveDays })}
              </span>
            )}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowDeleteModal(true)}
            className="btn-primary flex items-center gap-2"
            title={t('branches.openBatchDeleteModal')}
          >
            <Zap className="h-4 w-4" />
            {t('branches.batchDelete')}
          </button>
          
          <button
            onClick={onRefresh}
            className="btn-secondary flex items-center gap-2"
            title={t('branches.reloadRepoInfo')}
          >
            <RefreshCw className="h-4 w-4" />
            {t('common.refresh')}
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="card">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {t('branches.inactiveDays')}:
            </label>
            <select
              value={inactiveDays}
              onChange={(e) => setInactiveDays(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-sm"
            >
              <option value={7}>7 {t('branches.inactiveDays')}</option>
              <option value={14}>14 {t('branches.inactiveDays')}</option>
              <option value={30}>30 {t('branches.inactiveDays')}</option>
              <option value={60}>60 {t('branches.inactiveDays')}</option>
              <option value={90}>90 {t('branches.inactiveDays')}</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input
              id="show-inactive"
              type="checkbox"
              checked={showInactiveOnly}
              onChange={(e) => setShowInactiveOnly(e.target.checked)}
              className="rounded border-gray-300"
            />
            <label htmlFor="show-inactive" className="text-sm text-gray-700 dark:text-gray-300">
              {t('branches.showInactiveOnly')}
            </label>
          </div>

        </div>
      </div>

      {/* Branch List */}
      <div className="card">
        <div className="space-y-3">
          {displayBranches.map((branch) => {
            const daysAgo = getDaysAgo(branch.lastCommitDate)
            const isInactive = inactiveBranches.some(b => b.name === branch.name)
            const isDeleting_ = isDeleting === branch.name
            
            return (
              <div
                key={`${branch.name}-${branch.remote ? 'remote' : 'local'}-${branch.current ? 'current' : 'other'}`}
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  branch.current 
                    ? 'border-primary-200 bg-primary-50' 
                    : isInactive
                      ? 'border-orange-200 bg-orange-50'
                      : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <GitBranch className={`h-5 w-5 ${
                    branch.current ? 'text-primary-600' : 'text-gray-500'
                  }`} />
                  
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${
                        branch.current ? 'text-primary-900' : 'text-gray-900'
                      }`}>
                        {branch.name}
                      </span>
                      
                      {branch.current && (
                        <span className="px-2 py-1 text-xs bg-primary-100 text-primary-800 rounded-full">
                          {t('branches.currentBranch')}
                        </span>
                      )}
                      
                      {branch.remote && (
                        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                          {t('branches.remoteBranch')}
                        </span>
                      )}
                      
                      {isInactive && (
                        <span className="px-2 py-1 text-xs bg-orange-100 text-orange-800 rounded-full flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {t('branches.inactiveBranch')}
                        </span>
                      )}
                    </div>
                    
                    <div className="text-sm text-gray-500 mt-1">
                      {branch.lastCommitAuthor && (
                        <>
                          {t('branches.lastCommit')}: {branch.lastCommitAuthor} · {formatDate(branch.lastCommitDate)}
                          {daysAgo !== null && daysAgo > 0 && (
                            <span className="ml-1">({t('branches.daysAgo', { days: daysAgo })})</span>
                          )}
                        </>
                      )}
                      
                      {branch.lastCommitHash && (
                        <span className="ml-2 font-mono text-xs">
                          {branch.lastCommitHash.substring(0, 7)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {!branch.current && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDeleteBranch(branch.name, false)}
                      disabled={isDeleting_}
                      className="btn-danger text-sm flex items-center gap-1"
                      title={t('branches.deleteBranch', { name: branch.name })}
                    >
                      {isDeleting_ ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                      {t('common.delete')}
                    </button>
                  </div>
                )}
              </div>
            )
          })}

          {displayBranches.length === 0 && (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              {showInactiveOnly ? t('branches.noInactiveBranches') : t('branches.noBranches')}
            </div>
          )}
        </div>
      </div>

      {/* Branch Delete Modal */}
      <BranchDeleteModal
        isOpen={showDeleteModal}
        branches={repository.branches}
        currentBranch={repository.currentBranch || ''}
        inactiveBranches={inactiveBranches}
        onClose={() => setShowDeleteModal(false)}
        onDeleteBranches={handleBatchDeleteBranches}
      />
    </div>
  )
}

export default BranchManager