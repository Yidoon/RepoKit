import React, { useState } from 'react'
import { X, GitBranch, Clock, AlertTriangle, Trash2 } from 'lucide-react'
import { GitBranch as GitBranchType } from '../types/git'
import { useI18n } from '../contexts/I18nContext'

interface BranchDeleteModalProps {
  isOpen: boolean
  branches: GitBranchType[]
  currentBranch: string
  inactiveBranches: GitBranchType[]
  onClose: () => void
  onDeleteBranches: (branchNames: string[]) => Promise<void>
}

const BranchDeleteModal: React.FC<BranchDeleteModalProps> = ({
  isOpen,
  branches,
  currentBranch,
  inactiveBranches,
  onClose,
  onDeleteBranches
}) => {
  const { t } = useI18n()
  const [selectedBranches, setSelectedBranches] = useState<string[]>([])
  const [isDeleting, setIsDeleting] = useState(false)
  const [hasInitialized, setHasInitialized] = useState(false)

  // Auto-select inactive branches when modal opens
  React.useEffect(() => {
    if (isOpen && !hasInitialized) {
      const inactiveNames = inactiveBranches
        .filter(branch => branch.name !== currentBranch)
        .map(branch => branch.name)
      setSelectedBranches(inactiveNames)
      setHasInitialized(true)
    } else if (!isOpen) {
      setHasInitialized(false)
      setSelectedBranches([])
    }
  }, [isOpen, inactiveBranches, currentBranch, hasInitialized])

  if (!isOpen) return null

  const formatDate = (date: Date | null) => {
    if (!date) return '未知'
    return date.toLocaleDateString('zh-CN')
  }

  const getDaysAgo = (date: Date | null) => {
    if (!date) return null
    const now = new Date()
    const diffTime = now.getTime() - date.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const handleSelectBranch = (branchName: string) => {
    setSelectedBranches(prev => 
      prev.includes(branchName)
        ? prev.filter(name => name !== branchName)
        : [...prev, branchName]
    )
  }

  const handleSelectAll = () => {
    const deletableBranches = branches
      .filter(branch => branch.name !== currentBranch)
      .map(branch => branch.name)
    
    if (selectedBranches.length === deletableBranches.length) {
      setSelectedBranches([])
    } else {
      setSelectedBranches(deletableBranches)
    }
  }

  const handleDelete = async () => {
    if (selectedBranches.length === 0) return

    const confirmMessage = `确定要删除选中的 ${selectedBranches.length} 个分支吗？\n\n${selectedBranches.join('\n')}\n\n此操作无法撤销。`
    
    if (confirm(confirmMessage)) {
      setIsDeleting(true)
      try {
        await onDeleteBranches(selectedBranches)
        setSelectedBranches([])
        onClose()
      } finally {
        setIsDeleting(false)
      }
    }
  }

  const deletableBranches = branches.filter(branch => branch.name !== currentBranch)
  const isAllSelected = deletableBranches.length > 0 && selectedBranches.length === deletableBranches.length

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">批量删除分支</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {t('branches.batchDeleteDesc', { total: branches.length, deletable: deletableBranches.length })}
              {inactiveBranches.length > 0 && (
                <span className="text-orange-600">
                  {t('branches.autoSelected', { count: inactiveBranches.filter(b => b.name !== currentBranch).length })}
                </span>
              )}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title={t('branches.closeBatchDeleteDialog')}
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={handleSelectAll}
                disabled={deletableBranches.length === 0}
                className="rounded border-gray-300"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t('branches.selectAllDeletable')} ({deletableBranches.length})
              </span>
            </label>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {t('branches.selected', { count: selectedBranches.length })}
            </span>
            <button
              onClick={handleDelete}
              disabled={selectedBranches.length === 0 || isDeleting}
              className="btn-danger flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              title={selectedBranches.length === 0 ? t('branches.pleaseSelectBranches') : t('branches.confirmDeleteSelected', { count: selectedBranches.length })}
            >
              {isDeleting ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
              {isDeleting ? t('common.deleting') : t('branches.confirmDeleteSelected', { count: selectedBranches.length })}
            </button>
          </div>
        </div>

        {/* Branch List */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-2">
            {branches.map((branch) => {
              const daysAgo = getDaysAgo(branch.lastCommitDate)
              const isCurrentBranch = branch.name === currentBranch
              const isSelected = selectedBranches.includes(branch.name)
              const isDeletable = !isCurrentBranch
              const isInactive = inactiveBranches.some(b => b.name === branch.name)

              return (
                <div
                  key={`${branch.name}-${branch.remote ? 'remote' : 'local'}`}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                    isCurrentBranch
                      ? 'border-primary-200 bg-primary-50'
                      : isSelected
                        ? 'border-red-200 bg-red-50'
                        : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  {/* Checkbox */}
                  <div className="flex items-center">
                    {isDeletable ? (
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSelectBranch(branch.name)}
                        className="rounded border-gray-300"
                      />
                    ) : (
                      <div className="w-4 h-4 flex items-center justify-center">
                        <AlertTriangle className="h-4 w-4 text-orange-500" />
                      </div>
                    )}
                  </div>

                  {/* Branch Icon */}
                  <GitBranch className={`h-4 w-4 flex-shrink-0 ${
                    isCurrentBranch ? 'text-primary-600' : 'text-gray-500'
                  }`} />

                  {/* Branch Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`font-medium truncate ${
                        isCurrentBranch ? 'text-primary-900' : 'text-gray-900'
                      }`}>
                        {branch.name}
                      </span>
                      
                      {isCurrentBranch && (
                        <span className="px-2 py-1 text-xs bg-primary-100 text-primary-800 rounded-full whitespace-nowrap">
                          {t('branches.currentBranch')}
                        </span>
                      )}
                      
                      <span className={`px-2 py-1 text-xs rounded-full whitespace-nowrap ${
                        branch.remote 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {branch.remote ? t('branches.remoteBranch') : t('branches.localBranch')}
                      </span>
                      
                      {isInactive && (
                        <span className="px-2 py-1 text-xs bg-orange-100 text-orange-800 rounded-full flex items-center gap-1 whitespace-nowrap">
                          <Clock className="h-3 w-3" />
                          {daysAgo && daysAgo > 0 ? t('branches.inactiveDaysLabel', { days: daysAgo }) : t('branches.inactiveBranch')}
                        </span>
                      )}
                    </div>
                    
                    <div className="text-sm text-gray-500 mt-1 truncate">
                      {branch.lastCommitAuthor && (
                        <>
                          {t('branches.lastCommit')}: {branch.lastCommitAuthor} · {formatDate(branch.lastCommitDate)}
                          {branch.lastCommitHash && (
                            <span className="ml-2 font-mono text-xs">
                              {branch.lastCommitHash.substring(0, 7)}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  {/* Status */}
                  {!isDeletable && (
                    <div className="text-xs text-orange-600 font-medium whitespace-nowrap">
                      {t('branches.cannotDelete')}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-600">
            <AlertTriangle className="h-4 w-4 inline mr-1 text-orange-500" />
            {t('branches.switchBranchFirst')}
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="btn-secondary"
              title={t('branches.cancelBatchDelete')}
            >
              {t('common.cancel')}
            </button>
            <button
              onClick={handleDelete}
              disabled={selectedBranches.length === 0 || isDeleting}
              className="btn-danger disabled:opacity-50 disabled:cursor-not-allowed"
              title={selectedBranches.length === 0 ? t('branches.pleaseSelectBranches') : t('branches.confirmDeleteSelectedWarning', { count: selectedBranches.length })}
            >
              {t('branches.confirmDeleteSelected', { count: selectedBranches.length })}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BranchDeleteModal