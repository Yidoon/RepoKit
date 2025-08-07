import React, { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { GitRepository, CommitStats } from '../types/git'
import { Calendar, GitCommit, FileText, TrendingUp } from 'lucide-react'

interface StatsViewProps {
  repository: GitRepository
  onGetCommitStats: () => Promise<CommitStats[]>
}

const StatsView: React.FC<StatsViewProps> = ({ repository, onGetCommitStats }) => {
  const [commitStats, setCommitStats] = useState<CommitStats[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadCommitStats = async () => {
      setLoading(true)
      try {
        const stats = await onGetCommitStats()
        setCommitStats(stats)
      } finally {
        setLoading(false)
      }
    }
    
    loadCommitStats()
  }, [onGetCommitStats])

  const formatMonth = (dateString: string) => {
    const [year, month] = dateString.split('-')
    return `${year}/${month}`
  }

  const totalCommitsThisYear = () => {
    const currentYear = new Date().getFullYear()
    return commitStats
      .filter(stat => stat.date.startsWith(currentYear.toString()))
      .reduce((sum, stat) => sum + stat.count, 0)
  }

  const averageCommitsPerMonth = () => {
    if (commitStats.length === 0) return 0
    const total = commitStats.reduce((sum, stat) => sum + stat.count, 0)
    return Math.round(total / commitStats.length * 10) / 10
  }

  const mostActiveMonth = () => {
    if (commitStats.length === 0) return null
    const max = commitStats.reduce((prev, curr) => 
      curr.count > prev.count ? curr : prev
    )
    return { month: formatMonth(max.date), count: max.count }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">数据统计</h2>
          <p className="text-sm text-gray-500 mt-1">
            仓库的提交历史和代码统计信息
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">总提交数</p>
              <p className="text-2xl font-bold text-gray-900">{repository.totalCommits}</p>
            </div>
            <GitCommit className="h-8 w-8 text-primary-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">代码行数</p>
              <p className="text-2xl font-bold text-gray-900">{repository.codeLines.toLocaleString()}</p>
            </div>
            <FileText className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">今年提交数</p>
              <p className="text-2xl font-bold text-gray-900">{totalCommitsThisYear()}</p>
            </div>
            <Calendar className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">月均提交数</p>
              <p className="text-2xl font-bold text-gray-900">{averageCommitsPerMonth()}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-orange-600" />
          </div>
        </div>
      </div>

      {/* Commit Timeline */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">提交时间线</h3>
        
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            <span className="ml-2 text-gray-600">加载中...</span>
          </div>
        ) : commitStats.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            没有提交数据
          </div>
        ) : (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={commitStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={formatMonth}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(label) => `月份: ${formatMonth(label)}`}
                  formatter={(value) => [`${value} 次提交`, '提交数']}
                />
                <Line 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Monthly Commits Bar Chart */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">月度提交统计</h3>
        
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            <span className="ml-2 text-gray-600">加载中...</span>
          </div>
        ) : commitStats.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            没有提交数据
          </div>
        ) : (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={commitStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={formatMonth}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(label) => `月份: ${formatMonth(label)}`}
                  formatter={(value) => [`${value} 次提交`, '提交数']}
                />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Additional Stats */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">其他统计</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">分支信息</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">总分支数:</span>
                <span className="font-medium">{repository.branches.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">本地分支:</span>
                <span className="font-medium">
                  {repository.branches.filter(b => !b.remote).length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">远程分支:</span>
                <span className="font-medium">
                  {repository.branches.filter(b => b.remote).length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">当前分支:</span>
                <span className="font-medium text-primary-600">
                  {repository.currentBranch || '未知'}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">活跃度</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">协作者数量:</span>
                <span className="font-medium">{repository.collaborators.length}</span>
              </div>
              {mostActiveMonth() && (
                <div className="flex justify-between">
                  <span className="text-gray-600">最活跃月份:</span>
                  <span className="font-medium">
                    {mostActiveMonth()!.month} ({mostActiveMonth()!.count} 次提交)
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsView