# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

xBranch is a Git utility desktop application built with Electron, TypeScript, React, Vite, and TailwindCSS. It provides a dashboard-style interface for managing Git repositories with comprehensive Git analysis features.

## Key Features

- **Branch Management**: List, analyze, and delete local/remote branches
- **Inactive Branch Cleanup**: Detect and batch-delete stale branches
- **Repository Persistence**: Automatically remembers recently used repositories
- **Repository Health Checks**: Identify large files, missing remotes, and other issues
- **Git Data Visualization**: Charts showing commit history and monthly statistics
- **Collaborator Analysis**: View contributor activity and branch ownership
- **Remote Repository Integration**: One-click opening of remote repositories
- **Auto-Load**: Automatically loads the last used repository on startup

## Development Commands

```bash
# Install dependencies
npm install

# Development mode (runs both Vite and Electron)
npm run electron-dev

# Build the React app
npm run build-vite

# Build and package the desktop app
npm run dist

# Linting
npm run lint

# Type checking
npm run type-check
```

## Architecture

### Project Structure
```
src/
├── main/           # Electron main process
├── preload/        # Electron preload scripts  
├── renderer/       # React application entry
├── components/     # React UI components
├── hooks/          # Custom React hooks
├── utils/          # Utility functions (Git operations)
└── types/          # TypeScript type definitions
```

### Key Components
- `GitUtils`: Core Git operations using simple-git library
- `useGitRepository`: Main hook for repository state management
- `BranchManager`: Branch listing and cleanup functionality
- `HealthCheck`: Repository analysis and health scoring
- `StatsView`: Data visualization with Recharts
- `CollaboratorView`: Contributor analysis and activity tracking

### Git Operations
All Git operations are handled through the `GitUtils` class which wraps `simple-git`. The utility provides methods for:
- Branch listing and management
- Commit history analysis  
- Collaborator tracking
- Repository health checks
- Code metrics calculation

## Development Guidelines

- Follow SOLID principles for component design
- Keep components modular and focused on single responsibilities
- Use TypeScript strictly - avoid `any` types
- All UI text is in Chinese (中文)
- Maintain dashboard-style consistent UI patterns
- Use TailwindCSS utility classes for styling