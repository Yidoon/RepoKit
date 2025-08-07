import simpleGit, { SimpleGit, BranchSummary } from 'simple-git'
import { GitRepository, GitBranch, GitCollaborator, HealthIssue, CommitStats, GitConfig } from '../types/git'
import { promises as fs } from 'fs'
import path from 'path'

export class GitUtils {
  private git: SimpleGit

  constructor(repoPath: string) {
    this.git = simpleGit(repoPath)
  }

  async isGitRepository(): Promise<boolean> {
    try {
      await this.git.status()
      return true
    } catch {
      return false
    }
  }

  async getBranches(): Promise<GitBranch[]> {
    try {
      const branchSummary: BranchSummary = await this.git.branch(['-a', '--sort=-committerdate'])
      const branches: GitBranch[] = []

      for (const [branchName, branchInfo] of Object.entries(branchSummary.branches)) {
        if (branchName === branchSummary.current) continue

        const isRemote = branchName.startsWith('remotes/')
        const cleanName = isRemote ? branchName.replace('remotes/origin/', '') : branchName

        if (isRemote && branches.some(b => b.name === cleanName)) continue

        try {
          const log = await this.git.log({ from: branchName, maxCount: 1 })
          const lastCommit = log.latest

          branches.push({
            name: cleanName,
            current: branchName === branchSummary.current,
            remote: isRemote,
            lastCommitDate: lastCommit ? new Date(lastCommit.date) : null,
            lastCommitAuthor: lastCommit?.author_name || null,
            lastCommitHash: lastCommit?.hash || null
          })
        } catch {
          branches.push({
            name: cleanName,
            current: false,
            remote: isRemote,
            lastCommitDate: null,
            lastCommitAuthor: null,
            lastCommitHash: null
          })
        }
      }

      // Add current branch
      if (branchSummary.current) {
        try {
          const log = await this.git.log({ maxCount: 1 })
          const lastCommit = log.latest

          branches.unshift({
            name: branchSummary.current,
            current: true,
            remote: false,
            lastCommitDate: lastCommit ? new Date(lastCommit.date) : null,
            lastCommitAuthor: lastCommit?.author_name || null,
            lastCommitHash: lastCommit?.hash || null
          })
        } catch {
          branches.unshift({
            name: branchSummary.current,
            current: true,
            remote: false,
            lastCommitDate: null,
            lastCommitAuthor: null,
            lastCommitHash: null
          })
        }
      }

      return branches
    } catch (error) {
      console.error('Error getting branches:', error)
      return []
    }
  }

  async getInactiveBranches(daysSinceLastCommit: number = 30): Promise<GitBranch[]> {
    const branches = await this.getBranches()
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - daysSinceLastCommit)

    return branches.filter(branch => 
      !branch.current && 
      branch.lastCommitDate && 
      branch.lastCommitDate < cutoffDate
    )
  }

  async deleteBranch(branchName: string, force: boolean = false): Promise<boolean> {
    try {
      const flag = force ? '-D' : '-d'
      await this.git.deleteLocalBranch(branchName, flag === '-D')
      return true
    } catch (error) {
      console.error(`Error deleting branch ${branchName}:`, error)
      return false
    }
  }

  async getCollaborators(): Promise<GitCollaborator[]> {
    try {
      const log = await this.git.log()
      const collaboratorMap = new Map<string, GitCollaborator>()

      for (const commit of log.all) {
        const key = `${commit.author_name}<${commit.author_email}>`
        if (!collaboratorMap.has(key)) {
          collaboratorMap.set(key, {
            name: commit.author_name,
            email: commit.author_email,
            branchCount: 0,
            lastActive: new Date(commit.date)
          })
        } else {
          const collaborator = collaboratorMap.get(key)!
          if (new Date(commit.date) > collaborator.lastActive!) {
            collaborator.lastActive = new Date(commit.date)
          }
        }
      }

      // Count branches per collaborator
      const branches = await this.getBranches()
      for (const branch of branches) {
        if (branch.lastCommitAuthor) {
          for (const [, collaborator] of collaboratorMap) {
            if (collaborator.name === branch.lastCommitAuthor) {
              collaborator.branchCount++
              break
            }
          }
        }
      }

      return Array.from(collaboratorMap.values())
    } catch (error) {
      console.error('Error getting collaborators:', error)
      return []
    }
  }

  async getRemoteUrl(): Promise<string | null> {
    try {
      const remotes = await this.git.getRemotes(true)
      const origin = remotes.find(remote => remote.name === 'origin')
      return origin?.refs?.fetch || null
    } catch {
      return null
    }
  }

  async getCurrentBranch(): Promise<string | null> {
    try {
      const status = await this.git.status()
      return status.current || null
    } catch {
      return null
    }
  }

  async getTotalCommits(): Promise<number> {
    try {
      const log = await this.git.log()
      return log.total
    } catch {
      return 0
    }
  }

  async getCommitStats(): Promise<CommitStats[]> {
    try {
      const log = await this.git.log()
      const commitsByMonth = new Map<string, number>()

      for (const commit of log.all) {
        const date = new Date(commit.date)
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        commitsByMonth.set(monthKey, (commitsByMonth.get(monthKey) || 0) + 1)
      }

      return Array.from(commitsByMonth.entries())
        .map(([date, count]) => ({ date, count }))
        .sort((a, b) => a.date.localeCompare(b.date))
    } catch {
      return []
    }
  }

  async getGitConfig(): Promise<GitConfig> {
    try {
      let userName: string | null = null
      let userEmail: string | null = null
      
      try {
        const nameResult = await this.git.getConfig('user.name')
        userName = typeof nameResult === 'string' ? nameResult : nameResult?.value || null
      } catch {
        userName = null
      }
      
      try {
        const emailResult = await this.git.getConfig('user.email')
        userEmail = typeof emailResult === 'string' ? emailResult : emailResult?.value || null
      } catch {
        userEmail = null
      }
      
      return {
        userName,
        userEmail
      }
    } catch {
      return {
        userName: null,
        userEmail: null
      }
    }
  }

  async setGitConfig(userName?: string, userEmail?: string): Promise<boolean> {
    try {
      if (userName !== undefined) {
        if (userName.trim() === '') {
          // Remove the config if empty string
          await this.git.raw(['config', '--unset', 'user.name'])
        } else {
          await this.git.addConfig('user.name', userName)
        }
      }
      
      if (userEmail !== undefined) {
        if (userEmail.trim() === '') {
          // Remove the config if empty string
          await this.git.raw(['config', '--unset', 'user.email'])
        } else {
          await this.git.addConfig('user.email', userEmail)
        }
      }
      
      return true
    } catch (error) {
      console.error('Error setting git config:', error)
      return false
    }
  }
}

export async function checkRepositoryHealth(repoPath: string): Promise<HealthIssue[]> {
  const issues: HealthIssue[] = []

  try {
    const gitUtils = new GitUtils(repoPath)
    
    // Check for remote
    const remoteUrl = await gitUtils.getRemoteUrl()
    if (!remoteUrl) {
      issues.push({
        type: 'no-remote',
        message: '仓库没有配置远程地址',
        severity: 'medium'
      })
    }

    // Check for stale branches
    const inactiveBranches = await gitUtils.getInactiveBranches(90)
    if (inactiveBranches.length > 0) {
      issues.push({
        type: 'stale-branches',
        message: `发现 ${inactiveBranches.length} 个超过90天未更新的分支`,
        severity: 'low',
        count: inactiveBranches.length
      })
    }

    // Check total branch count
    const branches = await gitUtils.getBranches()
    if (branches.length >= 20) {
      issues.push({
        type: 'too-many-branches',
        message: `分支数量过多 (${branches.length}个)，建议定期清理`,
        severity: branches.length >= 30 ? 'high' : 'medium',
        count: branches.length
      })
    }

    // Check for recent activity
    const totalCommits = await gitUtils.getTotalCommits()
    const log = await gitUtils.git.log({ maxCount: 1 })
    if (log.latest) {
      const daysSinceLastCommit = Math.floor((Date.now() - new Date(log.latest.date).getTime()) / (1000 * 60 * 60 * 24))
      if (daysSinceLastCommit > 30) {
        issues.push({
          type: 'inactive-project',
          message: `项目已 ${daysSinceLastCommit} 天未提交代码`,
          severity: daysSinceLastCommit > 90 ? 'high' : 'medium'
        })
      }
    }

    // Check for uncommitted changes
    const status = await gitUtils.git.status()
    const hasChanges = status.files.length > 0
    if (hasChanges) {
      issues.push({
        type: 'uncommitted-changes',
        message: `工作目录有 ${status.files.length} 个未提交的文件`,
        severity: 'low',
        count: status.files.length
      })
    }

    // Check for README file
    await checkReadmeFile(repoPath, issues)

    // Check for large files and other code quality issues
    await checkCodeQuality(repoPath, issues)

    // Check commit message quality
    await checkCommitMessageQuality(gitUtils, issues)

  } catch (error) {
    console.error('Error checking repository health:', error)
  }

  return issues
}

async function checkReadmeFile(repoPath: string, issues: HealthIssue[]): Promise<void> {
  try {
    const readmeFiles = ['README.md', 'README.txt', 'readme.md', 'README.rst', 'README']
    let foundReadme = false
    
    for (const filename of readmeFiles) {
      try {
        const readmePath = path.join(repoPath, filename)
        const stats = await fs.stat(readmePath)
        if (stats.isFile()) {
          foundReadme = true
          
          // Check if README is too short
          const content = await fs.readFile(readmePath, 'utf-8')
          if (content.length < 100) {
            issues.push({
              type: 'no-readme',
              message: `README文件内容过少 (${content.length} 字符)，建议完善项目说明`,
              severity: 'low',
              filePath: readmePath
            })
          }
          break
        }
      } catch {
        // Continue checking other README files
      }
    }
    
    if (!foundReadme) {
      issues.push({
        type: 'no-readme',
        message: '项目缺少README文件',
        severity: 'medium'
      })
    }
  } catch (error) {
    console.error('Error checking README file:', error)
  }
}

async function checkCodeQuality(repoPath: string, issues: HealthIssue[]): Promise<void> {
  try {
    let todoCount = 0
    let maxDepth = 0
    let inconsistentNaming = 0
    
    const checkDirectory = async (dirPath: string, depth: number = 0): Promise<void> => {
      maxDepth = Math.max(maxDepth, depth)
      const entries = await fs.readdir(dirPath, { withFileTypes: true })
      
      for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name)
        
        if (entry.isDirectory()) {
          if (!entry.name.startsWith('.') && entry.name !== 'node_modules' && entry.name !== 'dist' && entry.name !== 'build') {
            await checkDirectory(fullPath, depth + 1)
          }
        } else if (entry.isFile()) {
          const ext = path.extname(entry.name).toLowerCase()
          const codeExtensions = ['.ts', '.tsx', '.js', '.jsx', '.py', '.java', '.cpp', '.c', '.cs', '.php', '.rb', '.go', '.vue', '.svelte']
          
          if (codeExtensions.includes(ext)) {
            try {
              const content = await fs.readFile(fullPath, 'utf-8')
              const lines = content.split('\n')
              
              // Check file size
              if (lines.length > 500) {
                issues.push({
                  type: 'large-file',
                  message: `文件 ${path.relative(repoPath, fullPath)} 有 ${lines.length} 行代码，建议拆分`,
                  severity: lines.length > 1000 ? 'high' : 'medium',
                  filePath: fullPath,
                  count: lines.length
                })
              }
              
              // Check for TODO comments
              const todoMatches = content.match(/\/\/\s*TODO|\/\*\s*TODO|\#\s*TODO|<!--\s*TODO/gi)
              if (todoMatches) {
                todoCount += todoMatches.length
              }
              
              // Check for long functions (simple heuristic)
              const functionMatches = content.match(/function\s+\w+|def\s+\w+|^\s*\w+\s*\([^)]*\)\s*{/gm)
              if (functionMatches) {
                for (const match of functionMatches) {
                  const functionStartIndex = content.indexOf(match)
                  const functionLines = content.substring(functionStartIndex).split('\n')
                  let braceCount = 0
                  let functionLength = 0
                  
                  for (const line of functionLines) {
                    braceCount += (line.match(/{/g) || []).length
                    braceCount -= (line.match(/}/g) || []).length
                    functionLength++
                    
                    if (braceCount === 0 && functionLength > 1) break
                  }
                  
                  if (functionLength > 50) {
                    issues.push({
                      type: 'long-function',
                      message: `文件 ${path.relative(repoPath, fullPath)} 中发现超长函数 (${functionLength}行)`,
                      severity: functionLength > 100 ? 'high' : 'medium',
                      filePath: fullPath,
                      count: functionLength
                    })
                    break // Only report one per file to avoid spam
                  }
                }
              }
              
              // Check naming consistency (simple check for camelCase vs snake_case mixing)
              const variableMatches = content.match(/\b[a-z][a-zA-Z0-9_]*\b/g)
              if (variableMatches) {
                const camelCaseCount = variableMatches.filter(name => /[A-Z]/.test(name)).length
                const snakeCaseCount = variableMatches.filter(name => /_/.test(name)).length
                
                if (camelCaseCount > 5 && snakeCaseCount > 5) {
                  inconsistentNaming++
                }
              }
              
            } catch {
              // Skip files that can't be read
            }
          }
        }
      }
    }
    
    await checkDirectory(repoPath)
    
    // Add issues based on findings
    if (maxDepth > 6) {
      issues.push({
        type: 'deep-directory',
        message: `目录层级过深 (${maxDepth}层)，建议重构项目结构`,
        severity: maxDepth > 8 ? 'high' : 'medium',
        count: maxDepth
      })
    }
    
    if (todoCount > 10) {
      issues.push({
        type: 'too-many-todos',
        message: `发现 ${todoCount} 个TODO注释，建议及时处理`,
        severity: todoCount > 20 ? 'medium' : 'low',
        count: todoCount
      })
    }
    
    if (inconsistentNaming > 3) {
      issues.push({
        type: 'naming-inconsistency',
        message: `发现 ${inconsistentNaming} 个文件存在命名风格不一致`,
        severity: 'low',
        count: inconsistentNaming
      })
    }
    
  } catch (error) {
    console.error('Error checking code quality:', error)
  }
}

async function checkCommitMessageQuality(gitUtils: GitUtils, issues: HealthIssue[]): Promise<void> {
  try {
    const log = await gitUtils.git.log({ maxCount: 20 })
    let shortMessageCount = 0
    
    for (const commit of log.all) {
      if (commit.message.length < 10) {
        shortMessageCount++
      }
    }
    
    if (shortMessageCount > 5) {
      issues.push({
        type: 'poor-commit-messages',
        message: `近期有 ${shortMessageCount} 个提交信息过短，建议写清楚改动内容`,
        severity: 'low',
        count: shortMessageCount
      })
    }
  } catch (error) {
    console.error('Error checking commit message quality:', error)
  }
}

export async function getCodeLineCount(repoPath: string): Promise<number> {
  let totalLines = 0

  try {
    const countLinesInDirectory = async (dirPath: string): Promise<void> => {
      const entries = await fs.readdir(dirPath, { withFileTypes: true })
      
      for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name)
        
        if (entry.isDirectory()) {
          if (!entry.name.startsWith('.') && entry.name !== 'node_modules') {
            await countLinesInDirectory(fullPath)
          }
        } else if (entry.isFile()) {
          const ext = path.extname(entry.name).toLowerCase()
          const codeExtensions = ['.ts', '.tsx', '.js', '.jsx', '.py', '.java', '.cpp', '.c', '.cs', '.php', '.rb', '.go']
          
          if (codeExtensions.includes(ext)) {
            try {
              const content = await fs.readFile(fullPath, 'utf-8')
              totalLines += content.split('\n').length
            } catch {
              // Skip files that can't be read
            }
          }
        }
      }
    }
    
    await countLinesInDirectory(repoPath)
  } catch (error) {
    console.error('Error counting code lines:', error)
  }

  return totalLines
}