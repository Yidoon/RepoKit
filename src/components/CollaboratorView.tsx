import React from 'react'
import { Users, GitBranch, Mail, Calendar, User } from 'lucide-react'
import { GitRepository } from '../types/git'

interface CollaboratorViewProps {
  repository: GitRepository
}

const CollaboratorView: React.FC<CollaboratorViewProps> = ({ repository }) => {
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

  const getActivityLevel = (lastActive: Date | null) => {
    const daysAgo = getDaysAgo(lastActive)
    if (!daysAgo) return { level: 'unknown', color: 'gray', label: '未知' }
    
    if (daysAgo <= 7) return { level: 'high', color: 'green', label: '活跃' }
    if (daysAgo <= 30) return { level: 'medium', color: 'yellow', label: '一般' }
    return { level: 'low', color: 'red', label: '不活跃' }
  }

  const getTotalBranches = () => {
    return repository.collaborators.reduce((sum, collaborator) => sum + collaborator.branchCount, 0)
  }

  const getMostActiveCollaborator = () => {
    if (repository.collaborators.length === 0) return null
    return repository.collaborators.reduce((prev, curr) => 
      curr.branchCount > prev.branchCount ? curr : prev
    )
  }

  const getRecentlyActiveCollaborators = () => {
    return repository.collaborators
      .filter(collaborator => {
        const daysAgo = getDaysAgo(collaborator.lastActive)
        return daysAgo !== null && daysAgo <= 30
      })
      .sort((a, b) => {
        if (!a.lastActive || !b.lastActive) return 0
        return b.lastActive.getTime() - a.lastActive.getTime()
      })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">协作者分析</h2>
          <p className="text-sm text-gray-500 mt-1">
            查看仓库中的协作者及其活跃度信息
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">总协作者</p>
              <p className="text-2xl font-bold text-gray-900">{repository.collaborators.length}</p>
            </div>
            <Users className="h-8 w-8 text-primary-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">活跃协作者</p>
              <p className="text-2xl font-bold text-gray-900">{getRecentlyActiveCollaborators().length}</p>
              <p className="text-xs text-gray-500">过去30天</p>
            </div>
            <User className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">关联分支</p>
              <p className="text-2xl font-bold text-gray-900">{getTotalBranches()}</p>
            </div>
            <GitBranch className="h-8 w-8 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Most Active Collaborator */}
      {getMostActiveCollaborator() && (
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">最活跃协作者</h3>
          <div className="p-4 bg-primary-50 border border-primary-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                {getMostActiveCollaborator()!.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="font-medium text-gray-900">{getMostActiveCollaborator()!.name}</div>
                <div className="text-sm text-gray-500">{getMostActiveCollaborator()!.email}</div>
                <div className="text-sm text-primary-600 mt-1">
                  {getMostActiveCollaborator()!.branchCount} 个分支 · 
                  最后活跃: {formatDate(getMostActiveCollaborator()!.lastActive)}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Collaborator List */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          所有协作者 ({repository.collaborators.length})
        </h3>

        {repository.collaborators.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            没有找到协作者信息
          </div>
        ) : (
          <div className="space-y-3">
            {repository.collaborators
              .sort((a, b) => {
                // Sort by last active date (most recent first)
                if (!a.lastActive && !b.lastActive) return 0
                if (!a.lastActive) return 1
                if (!b.lastActive) return -1
                return b.lastActive.getTime() - a.lastActive.getTime()
              })
              .map((collaborator, index) => {
                const activity = getActivityLevel(collaborator.lastActive)
                const daysAgo = getDaysAgo(collaborator.lastActive)
                
                return (
                  <div
                    key={`${collaborator.name}-${collaborator.email}-${index}`}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 rounded-lg border border-gray-200 bg-gray-50 gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 bg-gray-600 text-white rounded-full flex items-center justify-center font-medium flex-shrink-0">
                        {collaborator.name.charAt(0).toUpperCase()}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 truncate">{collaborator.name}</div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-gray-500 mt-1">
                          <span className="flex items-center gap-1 min-w-0">
                            <Mail className="h-4 w-4 flex-shrink-0" />
                            <span className="truncate">{collaborator.email}</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <GitBranch className="h-4 w-4" />
                            {collaborator.branchCount} 个分支
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span className="truncate">{formatDate(collaborator.lastActive)}
                            {daysAgo !== null && daysAgo > 0 && (
                              <span className="ml-1">({daysAgo} 天前)</span>
                            )}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 sm:justify-end">
                      <span className={`px-3 py-1 text-xs rounded-full whitespace-nowrap ${
                        activity.color === 'green' 
                          ? 'bg-green-100 text-green-800' 
                          : activity.color === 'yellow'
                            ? 'bg-yellow-100 text-yellow-800'
                            : activity.color === 'red'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-gray-100 text-gray-800'
                      }`}>
                        {activity.label}
                      </span>
                    </div>
                  </div>
                )
              })}
          </div>
        )}
      </div>

      {/* Activity Summary */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">活跃度分布</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {repository.collaborators.filter(c => getActivityLevel(c.lastActive).level === 'high').length}
              </div>
              <div className="text-sm text-green-700 mt-1">活跃 (7天内)</div>
            </div>
          </div>

          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {repository.collaborators.filter(c => getActivityLevel(c.lastActive).level === 'medium').length}
              </div>
              <div className="text-sm text-yellow-700 mt-1">一般 (30天内)</div>
            </div>
          </div>

          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {repository.collaborators.filter(c => getActivityLevel(c.lastActive).level === 'low').length}
              </div>
              <div className="text-sm text-red-700 mt-1">不活跃 (30天以上)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollaboratorView