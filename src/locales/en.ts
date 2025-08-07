export const en = {
  // Common
  common: {
    confirm: 'Confirm',
    cancel: 'Cancel',
    save: 'Save',
    saving: 'Saving...',
    delete: 'Delete',
    deleting: 'Deleting...',
    loading: 'Loading...',
    refresh: 'Refresh',
    close: 'Close',
    settings: 'Settings',
    settingsDesc: 'Manage application preferences including appearance and language',
    back: 'Back',
    unknown: 'Unknown',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    info: 'Info'
  },

  // App
  app: {
    title: 'RepoKit',
    subtitle: 'A modern Git repository management tool'
  },

  // Navigation
  nav: {
    branches: 'Branch Management',
    collaborators: 'Collaborators',
    stats: 'Statistics',
    health: 'Health Check',
    repoInfo: 'Repository Info',
    settings: 'Settings'
  },

  // Theme
  theme: {
    title: 'Appearance',
    light: 'Light Mode',
    dark: 'Dark Mode',
    system: 'System',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode'
  },

  // Language
  language: {
    chinese: '中文',
    english: 'English',
    switchLanguage: 'Switch Language'
  },

  // Actions
  actions: {
    openInFinder: 'Open in Finder',
    openInCode: 'Open in VS Code',
    openRemoteRepo: 'Open Remote Repository',
    selectRepo: 'Select Repository',
    addProject: 'Add Project',
    removeFromList: 'Remove from List'
  },

  // Homepage
  homepage: {
    title: 'My Git Projects',
    noProjects: 'No Git projects yet',
    noProjectsDesc: 'Click the "Add Project" button to select a Git repository and start using RepoKit to manage your projects',
    projectCount: 'Managing {count} Git projects, click on project cards to enter management interface',
    noProjectsAction: 'No Git projects managed yet, click the button below to start adding',
    selectGitProject: 'Select Git Project',
    refreshList: 'Refresh List',
    loadingProjects: 'Loading project list...',
    lastUsed: 'Last used',
    justNow: 'Just now',
    hoursAgo: 'Used {hours} hours ago',
    yesterday: 'Used yesterday',
    daysAgo: 'Used {days} days ago',
    usedOn: 'Used on {date}'
  },

  // Repository
  repository: {
    selectRepo: 'Select Git Repository',
    selectRepoDesc: 'Click the "Select Repository" button in the top right to get started',
    currentRepo: 'Current Repository',
    repoName: 'Repository Name',
    localPath: 'Local Path',
    currentBranch: 'Current Branch',
    remoteUrl: 'Remote URL',
    noRemoteUrl: 'No remote URL configured',
    stats: 'Statistics',
    branchCount: 'Branches',
    commitCount: 'Commits',
    copyName: 'Copy Name',
    copyPath: 'Copy Path',
    copyUrl: 'Copy URL',
    openRemote: 'Open Remote Repository',
    copyRepoPath: 'Copy Repository Path',
    copyRemoteUrl: 'Copy Remote URL',
    quickActions: 'Quick Actions'
  },

  // Branch Management
  branches: {
    title: 'Branch Management',
    totalBranches: 'Total {count} branches',
    inactiveBranches: ', {count} of them not updated for over {days} days',
    batchDelete: 'Batch Delete',
    batchDeleteTitle: 'Batch Delete Branches',
    batchDeleteDesc: 'Select branches to delete ({total} total branches, {deletable} deletable)',
    autoSelected: ', auto-selected {count} inactive branches',
    inactiveDays: 'Inactive days',
    showInactiveOnly: 'Show inactive only',
    deleteAllInactive: 'Delete all inactive',
    selectAllDeletable: 'Select all deletable',
    selected: 'Selected {count} branches',
    confirmDelete: 'Are you sure you want to delete the selected {count} branches?\\n\\n{branches}\\n\\nThis action cannot be undone.',
    confirmDeleteInactive: 'Are you sure you want to delete all {count} inactive branches?',
    deleteBranch: 'Delete branch "{name}"',
    deleteSuccess: 'Deleted {count} branches',
    deleteWithFailures: 'Successfully deleted {success} branches, {failed} failed:\\n{failedBranches}',
    currentBranch: 'Current',
    remoteBranch: 'Remote',
    localBranch: 'Local',
    inactiveBranch: 'Inactive',
    inactiveDaysLabel: 'Inactive ({days} days)',
    lastCommit: 'Last commit',
    daysAgo: '{days} days ago',
    cannotDelete: 'Cannot delete',
    switchBranchFirst: 'Cannot delete current branch, please switch to another branch first',
    noInactiveBranches: 'No inactive branches',
    noBranches: 'No branches found',
    openBatchDeleteModal: 'Open batch delete branch selector',
    reloadRepoInfo: 'Reload repository and branch information',
    deleteAllInactiveTooltip: 'Delete all branches not updated for over {days} days with one click',
    closeBatchDeleteDialog: 'Close batch delete dialog',
    pleaseSelectBranches: 'Please select branches to delete first',
    confirmDeleteSelected: 'Delete selected {count} branches',
    confirmDeleteSelectedWarning: 'Confirm deleting selected {count} branches, this action cannot be undone',
    cancelBatchDelete: 'Cancel batch delete operation'
  },

  // Collaborators
  collaborators: {
    title: 'Collaborator Analysis',
    description: 'View collaborators and their activity information in the repository',
    totalCollaborators: 'Total Collaborators',
    activeCollaborators: 'Active Collaborators',
    last30Days: 'Last 30 Days',
    associatedBranches: 'Associated Branches',
    mostActiveCollaborator: 'Most Active Collaborator',
    lastActive: 'Last Active',
    branches: ' branches',
    allCollaborators: 'All Collaborators',
    noCollaborators: 'No collaborator information found',
    activityDistribution: 'Activity Distribution',
    active: 'Active',
    within7Days: 'Active (within 7 days)',
    moderate: 'Moderate',
    within30Days: 'Moderate (within 30 days)',
    inactive: 'Inactive',
    over30Days: 'Inactive (over 30 days)'
  },

  // Statistics
  stats: {
    title: 'Statistics',
    description: 'View commit statistics and data analysis of the repository',
    commitTrends: 'Commit Trends',
    monthlyCommits: 'Monthly Commits',
    totalCommits: 'Total Commits',
    codeLines: 'Lines of Code',
    noStatsData: 'No statistics data available',
    loadingStats: 'Loading statistics...',
    month: 'Month',
    commits: 'Commits',
    date: 'Date'
  },

  // Health Check
  health: {
    title: 'Repository Health Check',
    description: 'Check for potential issues in the repository and improvement suggestions',
    recheck: 'Recheck',
    rechecking: 'Checking...',
    healthScore: 'Health Score',
    scoreDescription: 'Overall health score calculated based on issues found',
    issuesFound: 'Issues Found',
    issuesCount: 'Issues Found ({count})',
    repoHealthy: 'Repository is healthy',
    repoHealthyDesc: 'No obvious issues found, keep up the good code management practices!',
    highRisk: 'High Risk',
    mediumRisk: 'Medium Risk',
    lowRisk: 'Low Risk',
    healthStandards: 'Health Check Standards',
    codeQualityMetrics: 'Code Quality Metrics',
    projectManagementMetrics: 'Project Management Metrics',
    projectStructureMetrics: 'Project Structure Metrics',
    collaborationQualityMetrics: 'Collaboration Quality Metrics',
    fileLinesLimit: 'File Lines Limit',
    functionLengthLimit: 'Function Length Limit',
    directoryDepthLimit: 'Directory Depth Limit',
    todoCheckLimit: 'TODO Check',
    branchActiveLimit: 'Branch Active Period',
    branchCountWarning: 'Branch Count Warning',
    commitFrequencyCheck: 'Commit Frequency Check',
    remoteSyncStatus: 'Remote Sync Status',
    readmeFileRequired: 'README File',
    configFileIntegrity: 'Config File Integrity',
    namingConsistency: 'Naming Consistency',
    commentCoverage: 'Comment Coverage',
    activeContributors: 'Active Contributors',
    commitMessageQuality: 'Commit Message Quality',
    workingDirStatus: 'Working Directory Status',
    syncStatus: 'Sync Status',
    lines500: '≤ 500 lines',
    lines50: '≤ 50 lines',
    depth6: '≤ 6 levels',
    handleTimely: 'Handle timely',
    days90: '≤ 90 days',
    branches20: '≥ 20 branches',
    once7Days: 'At least once every 7 days',
    mustConfig: 'Must configure',
    mustExist: 'Must exist',
    checkCommonConfig: 'Check common configs',
    consistencyCheck: 'Consistency check',
    recommend10Percent: 'Recommend ≥ 10%',
    within30Days: 'Commits within 30 days',
    length10Chars: 'Length ≥ 10 chars',
    noUncommittedChanges: 'No uncommitted changes',
    noUnpushedCommits: 'No unpushed commits',
    improvements: 'Improvement Suggestions',
    cleanupInactiveBranches: 'Regular cleanup of inactive branches',
    cleanupInactiveBranchesDesc: 'Recommend monthly cleanup of feature branches not updated for over 90 days to keep repository clean',
    splitLargeFiles: 'Split large files and functions',
    splitLargeFilesDesc: 'Files over 500 lines and functions over 50 lines are recommended to be split for better readability and maintainability',
    improveDocumentation: 'Improve project documentation',
    improveDocumentationDesc: 'Ensure README file exists and is complete, add necessary project descriptions and usage guides',
    improveComments: 'Improve code comment quality',
    improveCommentsDesc: 'Add comments for complex logic, keep comments synchronized with code updates'
  },

  // Git Configuration
  git: {
    gitConfig: 'Git Configuration',
    username: 'Username',
    email: 'Email',
    edit: 'Edit',
    notSet: 'Not set',
    copyUsername: 'Copy Username',
    copyEmail: 'Copy Email',
    editTip: 'Tip: These settings will be applied to the current Git repository. Leave blank to remove the corresponding configuration item.',
    configSaveFailed: 'Failed to save Git configuration',
    configSaveError: 'Error occurred while saving Git configuration',
    enterUsername: 'Enter Git username',
    enterEmail: 'Enter Git email address'
  },

  // Error Messages
  errors: {
    loadRepoFailed: 'Failed to load repository',
    selectDirFailed: 'Failed to select directory',
    notValidGitRepo: 'Selected directory is not a valid Git repository',
    deleteBranchFailed: 'Failed to delete branch',
    getInactiveBranchesFailed: 'Failed to get inactive branches',
    getCommitStatsFailed: 'Failed to get commit statistics',
    getGitConfigFailed: 'Failed to get Git configuration',
    setGitConfigFailed: 'Failed to set Git configuration',
    loadSavedReposFailed: 'Failed to load saved repositories',
    removeRepoFailed: 'Failed to remove repository',
    openDirFailed: 'Failed to open directory',
    openInCodeFailed: 'Failed to open in VS Code',
    openRemoteRepoFailed: 'Failed to open remote repository',
    loadLastRepoFailed: 'Failed to load last used repository'
  }
}