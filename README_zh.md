# RepoKit

<div align="center">

![RepoKit Logo](https://via.placeholder.com/128x128/6366F1/FFFFFF?text=RK)

**一个现代化的 Git 仓库管理工具**

[![Electron](https://img.shields.io/badge/Electron-2B2E3A?style=flat-square&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

[功能特性](#✨-功能特性) • [安装使用](#🚀-安装使用) • [技术栈](#🛠-技术栈) • [项目结构](#📁-项目结构)

</div>

---

## ✨ 功能特性

### 🌿 智能分支管理

- **可视化分支列表** - 清晰展示本地和远程分支
- **批量删除分支** - 一键选择和删除多个分支
- **智能不活跃检测** - 自动识别长期未更新的分支
- **安全删除确认** - 防误删的多重确认机制
- **分支状态标识** - 当前分支、远程分支、不活跃分支标签

### 👥 协作者分析

- **贡献者统计** - 查看所有项目贡献者信息
- **活跃度分析** - 分析协作者的活跃程度
- **分支归属** - 展示每个协作者拥有的分支数量
- **最后活跃时间** - 追踪协作者的最后提交时间

### 📊 数据可视化

- **提交统计图表** - 直观的提交趋势分析
- **代码行数统计** - 项目代码规模概览
- **月度提交分析** - 按月展示开发活跃度
- **项目概览信息** - 关键指标一目了然

### 🏥 仓库健康检查

- **代码质量检测** - 发现超大文件、长函数等问题
- **项目结构分析** - 检查目录深度、命名规范
- **Git 最佳实践** - 提交信息质量、分支管理建议
- **健康评分系统** - 综合评估项目健康状况
- **改进建议** - 提供具体的优化建议

### ⚙️ 仓库配置管理

- **Git 配置编辑** - 直接修改用户名和邮箱
- **多仓库支持** - 同时管理多个 Git 项目
- **项目信息展示** - 仓库路径、远程地址等信息
- **一键远程访问** - 快速打开 GitHub/GitLab 仓库

### 🎨 现代化界面

- **响应式设计** - 完美适配不同屏幕尺寸
- **直观的 Dashboard** - 清晰的功能布局
- **暗色主题支持** - 护眼的视觉体验
- **流畅的动画** - 提升用户交互体验

---

## 🚀 安装使用

### 环境要求

- Node.js >= 16
- Git >= 2.0

### 开发环境

```bash
# 克隆项目
git clone https://github.com/your-username/RepoKit.git
cd RepoKit

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建应用
npm run build
```

### 使用说明

1. **选择仓库** - 首次启动时选择要管理的 Git 仓库
2. **查看仪表板** - 在主页查看项目概览信息
3. **分支管理** - 使用批量删除功能清理不活跃分支
4. **健康检查** - 定期检查仓库健康状况
5. **配置管理** - 根据需要调整 Git 配置

---

## 🛠 技术栈

### 核心技术

- **[Electron](https://www.electronjs.org/)** - 跨平台桌面应用框架
- **[React 18](https://reactjs.org/)** - 用户界面构建
- **[TypeScript](https://www.typescriptlang.org/)** - 类型安全的 JavaScript
- **[Vite](https://vitejs.dev/)** - 快速构建工具

### UI & 样式

- **[TailwindCSS](https://tailwindcss.com/)** - 实用优先的 CSS 框架
- **[Lucide React](https://lucide.dev/)** - 现代化图标库
- **[Recharts](https://recharts.org/)** - React 数据可视化

### Git 操作

- **[simple-git](https://github.com/steveukx/git-js)** - Node.js Git 接口
- **原生 Git 命令** - 完整的 Git 功能支持

---

## 📁 项目结构

```
RepoKit/
├── src/
│   ├── main/           # Electron 主进程
│   │   └── main.ts     # 应用入口
│   ├── renderer/       # React 渲染进程
│   │   └── App.tsx     # 主应用组件
│   ├── components/     # React 组件
│   │   ├── BranchManager.tsx
│   │   ├── CollaboratorView.tsx
│   │   ├── HealthCheck.tsx
│   │   └── ...
│   ├── hooks/          # 自定义 Hooks
│   ├── utils/          # 工具函数
│   │   └── gitUtils.ts # Git 操作工具
│   └── types/          # TypeScript 类型定义
├── dist/               # 构建输出
├── package.json
└── README.md
```

---

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交变更 (`git commit -m 'Add some amazing feature'`)
4. 推送分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

---

## 📄 许可证

本项目采用 [MIT 许可证](LICENSE)。

---
