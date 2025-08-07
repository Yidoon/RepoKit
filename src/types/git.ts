export interface GitBranch {
  name: string
  current: boolean
  remote: boolean
  lastCommitDate: Date | null
  lastCommitAuthor: string | null
  lastCommitHash: string | null
}

export interface GitRepository {
  path: string
  name: string
  currentBranch: string | null
  branches: GitBranch[]
  remoteUrl: string | null
  collaborators: GitCollaborator[]
  totalCommits: number
  codeLines: number
  healthIssues: HealthIssue[]
}

export interface GitCollaborator {
  name: string
  email: string
  branchCount: number
  lastActive: Date | null
}

export interface HealthIssue {
  type: 'large-file' | 'no-remote' | 'stale-branches' | 'long-function' | 'deep-directory' | 
        'too-many-branches' | 'no-readme' | 'poor-commit-messages' | 'uncommitted-changes' | 
        'unpushed-commits' | 'inactive-project' | 'too-many-todos' | 'naming-inconsistency'
  message: string
  severity: 'low' | 'medium' | 'high'
  filePath?: string
  count?: number
}

export interface CommitStats {
  date: string
  count: number
}

export interface GitConfig {
  userName: string | null
  userEmail: string | null
}