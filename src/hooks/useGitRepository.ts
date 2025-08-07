import { useState, useCallback } from 'react'
import { GitRepository, GitBranch, CommitStats, GitConfig } from '../types/git'

export function useGitRepository(repoPath: string | null) {
  const [repository, setRepository] = useState<GitRepository | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadRepository = useCallback(async (path: string) => {
    setLoading(true)
    setError(null)

    try {
      // Check if it's a valid git repository
      const isGitRepo = await window.electronAPI.gitIsRepository(path)
      if (!isGitRepo) {
        throw new Error('所选目录不是一个有效的Git仓库')
      }

      // Load all repository data from main process
      const repositoryData = await window.electronAPI.gitLoadRepository(path)
      setRepository(repositoryData)
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载仓库失败')
    } finally {
      setLoading(false)
    }
  }, [])

  const refreshRepository = useCallback(() => {
    if (repository) {
      loadRepository(repository.path)
    }
  }, [repository, loadRepository])

  const deleteBranch = useCallback(async (branchName: string, force: boolean = false): Promise<boolean> => {
    if (!repository) return false

    try {
      const success = await window.electronAPI.gitDeleteBranch(repository.path, branchName, force)
      
      if (success) {
        refreshRepository()
      }
      
      return success
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除分支失败')
      return false
    }
  }, [repository, refreshRepository])

  const getInactiveBranches = useCallback(async (days: number = 30): Promise<GitBranch[]> => {
    if (!repository) return []

    try {
      return await window.electronAPI.gitGetInactiveBranches(repository.path, days)
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取不活跃分支失败')
      return []
    }
  }, [repository])

  const getCommitStats = useCallback(async (): Promise<CommitStats[]> => {
    if (!repository) return []

    try {
      return await window.electronAPI.gitGetCommitStats(repository.path)
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取提交统计失败')
      return []
    }
  }, [repository])

  const getGitConfig = useCallback(async (): Promise<GitConfig | null> => {
    if (!repository) return null

    try {
      return await window.electronAPI.gitGetConfig(repository.path)
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取Git配置失败')
      return null
    }
  }, [repository])

  const setGitConfig = useCallback(async (userName?: string, userEmail?: string): Promise<boolean> => {
    if (!repository) return false

    try {
      return await window.electronAPI.gitSetConfig(repository.path, userName, userEmail)
    } catch (err) {
      setError(err instanceof Error ? err.message : '设置Git配置失败')
      return false
    }
  }, [repository])

  return {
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
  }
}