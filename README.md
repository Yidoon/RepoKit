# RepoKit

<div align="center">

![RepoKit Logo](https://via.placeholder.com/128x128/6366F1/FFFFFF?text=RK)

**A Modern Git Repository Management Tool**

[![Electron](https://img.shields.io/badge/Electron-2B2E3A?style=flat-square&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

[Features](#✨-features) • [Installation](#🚀-installation) • [Tech Stack](#🛠-tech-stack) • [Project Structure](#📁-project-structure) • [中文文档](README_zh.md)

</div>

---

## ✨ Features

### 🌿 Smart Branch Management

- **Visual Branch List** - Clear display of local and remote branches
- **Batch Delete Branches** - One-click selection and deletion of multiple branches
- **Smart Inactive Detection** - Automatically identify long-term inactive branches
- **Safe Delete Confirmation** - Multiple confirmation mechanisms to prevent accidental deletion
- **Branch Status Indicators** - Labels for current, remote, and inactive branches

### 👥 Collaborator Analysis

- **Contributor Statistics** - View information about all project contributors
- **Activity Analysis** - Analyze collaborator activity levels
- **Branch Ownership** - Show the number of branches owned by each collaborator
- **Last Activity Time** - Track collaborators' last commit times

### 📊 Data Visualization

- **Commit Statistics Charts** - Intuitive commit trend analysis
- **Code Line Statistics** - Project code scale overview
- **Monthly Commit Analysis** - Display development activity by month
- **Project Overview Info** - Key metrics at a glance

### 🏥 Repository Health Check

- **Code Quality Detection** - Discover issues like oversized files, long functions
- **Project Structure Analysis** - Check directory depth, naming conventions
- **Git Best Practices** - Commit message quality, branch management suggestions
- **Health Scoring System** - Comprehensive assessment of project health
- **Improvement Suggestions** - Provide specific optimization recommendations

### ⚙️ Repository Configuration Management

- **Git Configuration Editing** - Directly modify username and email
- **Multi-Repository Support** - Manage multiple Git projects simultaneously
- **Project Information Display** - Repository path, remote address, and other info
- **One-Click Remote Access** - Quick access to GitHub/GitLab repositories

### 🎨 Modern Interface

- **Responsive Design** - Perfect adaptation to different screen sizes
- **Intuitive Dashboard** - Clear functional layout
- **Dark Theme Support** - Eye-friendly visual experience
- **Smooth Animations** - Enhanced user interaction experience
- **Internationalization** - Support for Chinese and English languages

---

## 🚀 Installation

### Requirements

- Node.js >= 16
- Git >= 2.0

### Development Environment

```bash
# Clone the project
git clone https://github.com/your-username/RepoKit.git
cd RepoKit

# Install dependencies
npm install

# Start development server
npm run dev

# Build the application
npm run build
```

### Usage Instructions

1. **Select Repository** - Choose the Git repository you want to manage on first launch
2. **View Dashboard** - Check project overview information on the homepage
3. **Branch Management** - Use batch delete functionality to clean up inactive branches
4. **Health Check** - Regularly check repository health status
5. **Configuration Management** - Adjust Git configuration as needed
6. **Language Settings** - Switch between Chinese and English in Settings

---

## 🛠 Tech Stack

### Core Technologies

- **[Electron](https://www.electronjs.org/)** - Cross-platform desktop application framework
- **[React 18](https://reactjs.org/)** - User interface construction
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Vite](https://vitejs.dev/)** - Fast build tool

### UI & Styling

- **[TailwindCSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Lucide React](https://lucide.dev/)** - Modern icon library
- **[Recharts](https://recharts.org/)** - React data visualization

### Git Operations

- **[simple-git](https://github.com/steveukx/git-js)** - Node.js Git interface
- **Native Git Commands** - Complete Git functionality support

### Internationalization

- **Custom i18n System** - Built-in support for multiple languages
- **Theme System** - Light, dark, and system theme support

---

## 📁 Project Structure

```
RepoKit/
├── src/
│   ├── main/              # Electron main process
│   │   └── main.ts        # Application entry point
│   ├── renderer/          # React renderer process
│   │   └── App.tsx        # Main application component
│   ├── components/        # React components
│   │   ├── BranchManager.tsx
│   │   ├── CollaboratorView.tsx
│   │   ├── HealthCheck.tsx
│   │   ├── Settings.tsx
│   │   └── ...
│   ├── contexts/          # React contexts
│   │   ├── ThemeContext.tsx
│   │   └── I18nContext.tsx
│   ├── hooks/             # Custom hooks
│   ├── utils/             # Utility functions
│   │   └── gitUtils.ts    # Git operation utilities
│   ├── types/             # TypeScript type definitions
│   └── locales/           # Internationalization files
│       ├── zh.ts          # Chinese translations
│       └── en.ts          # English translations
├── dist/                  # Build output
├── package.json
├── README.md              # English documentation
└── README_zh.md           # Chinese documentation
```

---

## 🎯 Key Features

### Advanced Branch Management
- **Smart Filtering** - Filter branches by activity status
- **Batch Operations** - Select and delete multiple branches safely
- **Visual Indicators** - Clear labeling of branch types and status
- **Activity Tracking** - Monitor branch last commit dates

### Comprehensive Health Monitoring
- **Code Quality Metrics** - File size, function length, directory depth checks
- **Git Best Practices** - Commit message quality, branch management
- **Project Structure** - README files, configuration integrity
- **Collaboration Quality** - Active contributors, comment coverage

### Multi-Language Support
- **Interface Localization** - Complete Chinese and English support
- **Theme Adaptation** - Consistent experience across light and dark themes
- **Settings Management** - Centralized preference management

---

## 🤝 Contributing

We welcome Issues and Pull Requests!

1. Fork this repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Create a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Use conventional commit messages
- Add appropriate tests for new features
- Update documentation when necessary

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 📞 Support

If you have any questions or suggestions, please feel free to:

- 📧 Create an issue on GitHub
- 💬 Start a discussion in the repository
- 🌟 Star this repository if you find it helpful

---

<div align="center">

**Made with ❤️ for Git enthusiasts**

</div>