import React, { useState } from 'react'
import { AlertTriangle, CheckCircle, XCircle, FileText, GitBranch, Globe, RefreshCw, FolderOpen, MessageSquare, Code, Hash, Target } from 'lucide-react'
import { GitRepository, HealthIssue } from '../types/git'

interface HealthCheckProps {
  repository: GitRepository
  onRefresh: () => void
}

const HealthCheck: React.FC<HealthCheckProps> = ({ repository, onRefresh }) => {
  const [isRefreshing, setIsRefreshing] = useState(false)
  
  const handleRefresh = async () => {
    setIsRefreshing(true)
    try {
      await onRefresh()
    } finally {
      setTimeout(() => setIsRefreshing(false), 1000) // 给用户一个视觉反馈
    }
  }
  const getSeverityIcon = (severity: HealthIssue['severity']) => {
    switch (severity) {
      case 'high':
        return <XCircle className="h-5 w-5 text-red-500" />
      case 'medium':
        return <AlertTriangle className="h-5 w-5 text-orange-500" />
      case 'low':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
    }
  }

  const getSeverityBg = (severity: HealthIssue['severity']) => {
    switch (severity) {
      case 'high':
        return 'bg-red-50 border-red-200'
      case 'medium':
        return 'bg-orange-50 border-orange-200'
      case 'low':
        return 'bg-yellow-50 border-yellow-200'
    }
  }

  const getSeverityText = (severity: HealthIssue['severity']) => {
    switch (severity) {
      case 'high':
        return '高风险'
      case 'medium':
        return '中风险'
      case 'low':
        return '低风险'
    }
  }

  const getIssueIcon = (type: HealthIssue['type']) => {
    switch (type) {
      case 'large-file':
        return <FileText className="h-5 w-5" />
      case 'stale-branches':
        return <GitBranch className="h-5 w-5" />
      case 'no-remote':
        return <Globe className="h-5 w-5" />
      case 'long-function':
        return <Code className="h-5 w-5" />
      case 'deep-directory':
        return <FolderOpen className="h-5 w-5" />
      case 'too-many-branches':
        return <GitBranch className="h-5 w-5" />
      case 'no-readme':
        return <FileText className="h-5 w-5" />
      case 'poor-commit-messages':
        return <MessageSquare className="h-5 w-5" />
      case 'uncommitted-changes':
        return <AlertTriangle className="h-5 w-5" />
      case 'unpushed-commits':
        return <GitBranch className="h-5 w-5" />
      case 'inactive-project':
        return <AlertTriangle className="h-5 w-5" />
      case 'too-many-todos':
        return <Hash className="h-5 w-5" />
      case 'naming-inconsistency':
        return <Target className="h-5 w-5" />
      default:
        return <AlertTriangle className="h-5 w-5" />
    }
  }

  const healthScore = () => {
    if (repository.healthIssues.length === 0) return 100
    
    const highIssues = repository.healthIssues.filter(i => i.severity === 'high').length
    const mediumIssues = repository.healthIssues.filter(i => i.severity === 'medium').length
    const lowIssues = repository.healthIssues.filter(i => i.severity === 'low').length
    
    const penalty = highIssues * 30 + mediumIssues * 15 + lowIssues * 5
    return Math.max(0, 100 - penalty)
  }

  const score = healthScore()

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">仓库健康检查</h2>
          <p className="text-sm text-gray-500 mt-1">
            检查仓库中可能存在的问题和改进建议
          </p>
        </div>
        
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="btn-primary flex items-center gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? '检测中...' : '重新检测'}
        </button>
      </div>

      {/* Health Score */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">健康得分</h3>
            <p className="text-sm text-gray-500 mt-1">
              基于发现的问题计算的整体健康评分
            </p>
          </div>
          
          <div className={`px-6 py-3 rounded-lg ${getScoreBg(score)}`}>
            <div className={`text-3xl font-bold ${getScoreColor(score)}`}>
              {score}
            </div>
            <div className="text-sm text-gray-600 text-center">/ 100</div>
          </div>
        </div>
      </div>

      {/* Issues */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          发现的问题 ({repository.healthIssues.length})
        </h3>

        {repository.healthIssues.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-3" />
            <h4 className="text-lg font-medium text-gray-900 mb-2">
              仓库状态良好
            </h4>
            <p className="text-gray-500">
              没有发现明显的问题，继续保持良好的代码管理习惯！
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {repository.healthIssues.map((issue, index) => (
              <div
                key={`${issue.type}-${issue.message}-${index}`}
                className={`p-4 rounded-lg border ${getSeverityBg(issue.severity)}`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {getSeverityIcon(issue.severity)}
                    {getIssueIcon(issue.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                      <span className="font-medium text-gray-900">
                        {issue.message}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full whitespace-nowrap ${
                        issue.severity === 'high' 
                          ? 'bg-red-100 text-red-800' 
                          : issue.severity === 'medium'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {getSeverityText(issue.severity)}
                      </span>
                    </div>
                    
                    {issue.filePath && (
                      <div className="text-sm text-gray-500 font-mono truncate">
                        {issue.filePath}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Health Standards */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">健康检测标准</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3">代码质量指标</h4>
            <div className="space-y-2 text-sm">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">文件行数限制:</span>
                <span className="font-medium text-gray-900">≤ 500行</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">函数长度限制:</span>
                <span className="font-medium text-gray-900">≤ 50行</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">目录深度限制:</span>
                <span className="font-medium text-gray-900">≤ 6层</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">TODO标记检查:</span>
                <span className="font-medium text-gray-900">及时处理</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-3">项目管理指标</h4>
            <div className="space-y-2 text-sm">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">分支活跃期限:</span>
                <span className="font-medium text-gray-900">≤ 90天</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">分支数量警告:</span>
                <span className="font-medium text-gray-900">≥ 20个</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">提交频率检查:</span>
                <span className="font-medium text-gray-900">至少7天一次</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">远程同步状态:</span>
                <span className="font-medium text-gray-900">必须配置</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-3">项目结构指标</h4>
            <div className="space-y-2 text-sm">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">README文件:</span>
                <span className="font-medium text-gray-900">必须存在</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">配置文件完整性:</span>
                <span className="font-medium text-gray-900">检查常用配置</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">文件命名规范:</span>
                <span className="font-medium text-gray-900">一致性检查</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">注释覆盖率:</span>
                <span className="font-medium text-gray-900">建议 ≥ 10%</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-3">协作质量指标</h4>
            <div className="space-y-2 text-sm">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">活跃贡献者:</span>
                <span className="font-medium text-gray-900">30天内有提交</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">提交信息质量:</span>
                <span className="font-medium text-gray-900">长度 ≥ 10字符</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">工作目录状态:</span>
                <span className="font-medium text-gray-900">无未提交更改</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-gray-600">同步状态:</span>
                <span className="font-medium text-gray-900">无未推送提交</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">改进建议</h3>
        
        <div className="space-y-3">
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <div className="font-medium text-blue-900">定期清理不活跃分支</div>
                <div className="text-sm text-blue-700 mt-1">
                  建议每月清理超过90天未更新的功能分支，保持仓库整洁
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <div className="font-medium text-blue-900">拆分大文件和函数</div>
                <div className="text-sm text-blue-700 mt-1">
                  超过500行的文件和50行的函数建议拆分，提高代码可读性和可维护性
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <div className="font-medium text-blue-900">完善项目文档</div>
                <div className="text-sm text-blue-700 mt-1">
                  确保README文件存在且内容完整，添加必要的项目说明和使用指南
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <div className="font-medium text-blue-900">提高代码注释质量</div>
                <div className="text-sm text-blue-700 mt-1">
                  为复杂逻辑添加注释，保持注释与代码同步更新
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HealthCheck