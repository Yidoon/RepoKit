export const zh = {
  // Common
  common: {
    confirm: '确认',
    cancel: '取消',
    save: '保存',
    saving: '保存中...',
    delete: '删除',
    deleting: '删除中...',
    loading: '加载中...',
    refresh: '刷新',
    close: '关闭',
    settings: '设置',
    settingsDesc: '管理应用程序的外观、语言等偏好设置',
    back: '返回',
    unknown: '未知',
    error: '错误',
    success: '成功',
    warning: '警告',
    info: '信息'
  },

  // App
  app: {
    title: 'RepoKit',
    subtitle: '一个现代化的 Git 仓库管理工具'
  },

  // Navigation
  nav: {
    branches: '分支管理',
    collaborators: '协作者',
    stats: '数据统计',
    health: '健康检查',
    repoInfo: '仓库信息',
    settings: '设置'
  },

  // Theme
  theme: {
    title: '外观设置',
    light: '浅色模式',
    dark: '暗色模式',
    system: '跟随系统',
    switchToLight: '切换到浅色模式',
    switchToDark: '切换到暗色模式'
  },

  // Language
  language: {
    chinese: '中文',
    english: 'English',
    switchLanguage: '切换语言'
  },

  // Actions
  actions: {
    openInFinder: '在文件管理器中打开',
    openInCode: '在VS Code中打开',
    openRemoteRepo: '打开远程仓库',
    selectRepo: '选择仓库',
    addProject: '添加项目',
    removeFromList: '从列表中移除'
  },

  // Homepage
  homepage: {
    title: '我的 Git 项目',
    noProjects: '还没有Git项目',
    noProjectsDesc: '点击"添加项目"按钮选择一个Git仓库开始使用RepoKit管理您的项目',
    projectCount: '管理 {count} 个Git项目，点击项目卡片进入管理界面',
    noProjectsAction: '还没有管理任何Git项目，点击下方按钮开始添加',
    selectGitProject: '选择Git项目',
    refreshList: '刷新列表',
    loadingProjects: '加载项目列表中...',
    lastUsed: '最后使用',
    justNow: '刚才使用',
    hoursAgo: '{hours}小时前使用',
    yesterday: '昨天使用',
    daysAgo: '{days}天前使用',
    usedOn: '于 {date} 使用'
  },

  // Repository
  repository: {
    selectRepo: '选择Git仓库',
    selectRepoDesc: '点击右上角的"选择仓库"按钮来开始使用',
    currentRepo: '当前仓库',
    repoName: '仓库名称',
    localPath: '本地路径',
    currentBranch: '当前分支',
    remoteUrl: '远程地址',
    noRemoteUrl: '未配置远程地址',
    stats: '统计信息',
    branchCount: '分支数',
    commitCount: '提交数',
    copyName: '复制名称',
    copyPath: '复制路径',
    copyUrl: '复制地址',
    openRemote: '打开远程仓库',
    copyRepoPath: '复制仓库路径',
    copyRemoteUrl: '复制远程地址',
    quickActions: '快捷操作'
  },

  // Branch Management
  branches: {
    title: '分支管理',
    totalBranches: '共 {count} 个分支',
    inactiveBranches: '，其中 {count} 个超过 {days} 天未更新',
    batchDelete: '批量删除',
    batchDeleteTitle: '批量删除分支',
    batchDeleteDesc: '选择要删除的分支 (共 {total} 个分支，{deletable} 个可删除)',
    autoSelected: '，已自动选择 {count} 个不活跃分支',
    inactiveDays: '不活跃天数',
    showInactiveOnly: '只显示不活跃分支',
    deleteAllInactive: '删除所有不活跃分支',
    selectAllDeletable: '全选可删除分支',
    selected: '已选择 {count} 个分支',
    confirmDelete: '确定要删除选中的 {count} 个分支吗？\\n\\n{branches}\\n\\n此操作无法撤销。',
    confirmDeleteInactive: '确定要删除所有 {count} 个不活跃分支吗？',
    deleteBranch: '删除分支 "{name}"',
    deleteSuccess: '已删除 {count} 个分支',
    deleteWithFailures: '成功删除 {success} 个分支，{failed} 个分支删除失败：\\n{failedBranches}',
    currentBranch: '当前',
    remoteBranch: '远程',
    localBranch: '本地',
    inactiveBranch: '不活跃',
    inactiveDaysLabel: '不活跃 ({days}天)',
    lastCommit: '最后提交',
    daysAgo: '{days} 天前',
    cannotDelete: '无法删除',
    switchBranchFirst: '当前分支无法删除，请先切换到其他分支',
    noInactiveBranches: '没有不活跃的分支',
    noBranches: '没有找到分支',
    openBatchDeleteModal: '打开批量删除分支选择器',
    reloadRepoInfo: '重新加载仓库和分支信息',
    deleteAllInactiveTooltip: '一键删除所有超过 {days} 天未更新的分支',
    closeBatchDeleteDialog: '关闭批量删除对话框',
    pleaseSelectBranches: '请先选择要删除的分支',
    confirmDeleteSelected: '删除选中的 {count} 个分支',
    confirmDeleteSelectedWarning: '确认删除选中的 {count} 个分支，此操作不可撤销',
    cancelBatchDelete: '取消批量删除操作'
  },

  // Collaborators
  collaborators: {
    title: '协作者分析',
    description: '查看仓库中的协作者及其活跃度信息',
    totalCollaborators: '总协作者',
    activeCollaborators: '活跃协作者',
    last30Days: '过去30天',
    associatedBranches: '关联分支',
    mostActiveCollaborator: '最活跃协作者',
    lastActive: '最后活跃',
    branches: '个分支',
    allCollaborators: '所有协作者',
    noCollaborators: '没有找到协作者信息',
    activityDistribution: '活跃度分布',
    active: '活跃',
    within7Days: '活跃 (7天内)',
    moderate: '一般',
    within30Days: '一般 (30天内)',
    inactive: '不活跃',
    over30Days: '不活跃 (30天以上)'
  },

  // Statistics
  stats: {
    title: '数据统计',
    description: '查看仓库的提交统计和数据分析',
    commitTrends: '提交趋势',
    monthlyCommits: '每月提交数',
    totalCommits: '总提交数',
    codeLines: '代码行数',
    noStatsData: '暂无统计数据',
    loadingStats: '加载统计数据中...',
    month: '月份',
    commits: '提交数',
    date: '日期'
  },

  // Health Check
  health: {
    title: '仓库健康检查',
    description: '检查仓库中可能存在的问题和改进建议',
    recheck: '重新检测',
    rechecking: '检测中...',
    healthScore: '健康得分',
    scoreDescription: '基于发现的问题计算的整体健康评分',
    issuesFound: '发现的问题',
    issuesCount: '发现的问题 ({count})',
    repoHealthy: '仓库状态良好',
    repoHealthyDesc: '没有发现明显的问题，继续保持良好的代码管理习惯！',
    highRisk: '高风险',
    mediumRisk: '中风险',
    lowRisk: '低风险',
    healthStandards: '健康检测标准',
    codeQualityMetrics: '代码质量指标',
    projectManagementMetrics: '项目管理指标',
    projectStructureMetrics: '项目结构指标',
    collaborationQualityMetrics: '协作质量指标',
    fileLinesLimit: '文件行数限制',
    functionLengthLimit: '函数长度限制',
    directoryDepthLimit: '目录深度限制',
    todoCheckLimit: 'TODO标记检查',
    branchActiveLimit: '分支活跃期限',
    branchCountWarning: '分支数量警告',
    commitFrequencyCheck: '提交频率检查',
    remoteSyncStatus: '远程同步状态',
    readmeFileRequired: 'README文件',
    configFileIntegrity: '配置文件完整性',
    namingConsistency: '文件命名规范',
    commentCoverage: '注释覆盖率',
    activeContributors: '活跃贡献者',
    commitMessageQuality: '提交信息质量',
    workingDirStatus: '工作目录状态',
    syncStatus: '同步状态',
    lines500: '≤ 500行',
    lines50: '≤ 50行',
    depth6: '≤ 6层',
    handleTimely: '及时处理',
    days90: '≤ 90天',
    branches20: '≥ 20个',
    once7Days: '至少7天一次',
    mustConfig: '必须配置',
    mustExist: '必须存在',
    checkCommonConfig: '检查常用配置',
    consistencyCheck: '一致性检查',
    recommend10Percent: '建议 ≥ 10%',
    within30Days: '30天内有提交',
    length10Chars: '长度 ≥ 10字符',
    noUncommittedChanges: '无未提交更改',
    noUnpushedCommits: '无未推送提交',
    improvements: '改进建议',
    cleanupInactiveBranches: '定期清理不活跃分支',
    cleanupInactiveBranchesDesc: '建议每月清理超过90天未更新的功能分支，保持仓库整洁',
    splitLargeFiles: '拆分大文件和函数',
    splitLargeFilesDesc: '超过500行的文件和50行的函数建议拆分，提高代码可读性和可维护性',
    improveDocumentation: '完善项目文档',
    improveDocumentationDesc: '确保README文件存在且内容完整，添加必要的项目说明和使用指南',
    improveComments: '提高代码注释质量',
    improveCommentsDesc: '为复杂逻辑添加注释，保持注释与代码同步更新'
  },

  // Git Configuration
  git: {
    gitConfig: 'Git 配置',
    username: '用户名',
    email: '邮箱',
    edit: '编辑',
    notSet: '未设置',
    copyUsername: '复制用户名',
    copyEmail: '复制邮箱',
    editTip: '提示：这些设置将应用到当前Git仓库。留空则删除对应配置项。',
    configSaveFailed: '保存Git配置失败',
    configSaveError: '保存Git配置时发生错误',
    enterUsername: '输入Git用户名',
    enterEmail: '输入Git邮箱地址'
  },

  // Error Messages
  errors: {
    loadRepoFailed: '加载仓库失败',
    selectDirFailed: '选择目录失败',
    notValidGitRepo: '所选目录不是一个有效的Git仓库',
    deleteBranchFailed: '删除分支失败',
    getInactiveBranchesFailed: '获取不活跃分支失败',
    getCommitStatsFailed: '获取提交统计失败',
    getGitConfigFailed: '获取Git配置失败',
    setGitConfigFailed: '设置Git配置失败',
    loadSavedReposFailed: '加载保存的仓库失败',
    removeRepoFailed: '移除仓库失败',
    openDirFailed: '打开目录失败',
    openInCodeFailed: '在VS Code中打开失败',
    openRemoteRepoFailed: '打开远程仓库失败',
    loadLastRepoFailed: '加载最后使用的仓库失败'
  }
}