import { app, BrowserWindow, ipcMain, dialog, shell } from "electron";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import {
  GitUtils,
  checkRepositoryHealth,
  getCodeLineCount,
} from "../utils/gitUtils";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Storage for repositories
const getConfigPath = () => {
  const userDataPath = app.getPath("userData");
  return path.join(userDataPath, "repositories.json");
};

interface SavedRepository {
  path: string;
  name: string;
  lastAccessed: string;
}

const loadSavedRepositories = (): SavedRepository[] => {
  try {
    const configPath = getConfigPath();
    if (fs.existsSync(configPath)) {
      const data = fs.readFileSync(configPath, "utf-8");
      return JSON.parse(data);
    }
  } catch (error) {
    console.error("Error loading saved repositories:", error);
  }
  return [];
};

const saveSavedRepositories = (repositories: SavedRepository[]) => {
  try {
    const configPath = getConfigPath();
    const dir = path.dirname(configPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(configPath, JSON.stringify(repositories, null, 2));
  } catch (error) {
    console.error("Error saving repositories:", error);
  }
};

const addRepository = (repoPath: string, repoName: string) => {
  const repositories = loadSavedRepositories();
  const existing = repositories.findIndex((repo) => repo.path === repoPath);

  const repoData: SavedRepository = {
    path: repoPath,
    name: repoName,
    lastAccessed: new Date().toISOString(),
  };

  if (existing >= 0) {
    repositories[existing] = repoData;
  } else {
    repositories.unshift(repoData);
  }

  // Keep only the latest 10 repositories
  if (repositories.length > 10) {
    repositories.splice(10);
  }

  saveSavedRepositories(repositories);
};

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      enableRemoteModule: false,
      nodeIntegration: false,
    },
    titleBarStyle: "default",
    show: false,
  });

  if (process.env.NODE_ENV === "development") {
    mainWindow.loadURL("http://localhost:5173");
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, "../dist-react/index.html"));
  }

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
  });
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC handlers
ipcMain.handle("select-directory", async () => {
  const result = await dialog.showOpenDialog({
    properties: ["openDirectory"],
  });

  if (!result.canceled && result.filePaths.length > 0) {
    return result.filePaths[0];
  }
  return null;
});

ipcMain.handle("open-url", async (_, url: string) => {
  await shell.openExternal(url);
});

ipcMain.handle("open-directory", async (_, dirPath: string) => {
  await shell.showItemInFolder(dirPath);
});

ipcMain.handle("open-in-code", async (_, dirPath: string) => {
  const { spawn } = require("child_process");
  try {
    spawn("code", [dirPath], { detached: true, stdio: "ignore" });
  } catch (error) {
    console.error("Failed to open in VS Code:", error);
    // Fallback: try opening the directory
    await shell.openPath(dirPath);
  }
});

// Git operations
ipcMain.handle("git-is-repository", async (_, repoPath: string) => {
  try {
    const gitUtils = new GitUtils(repoPath);
    return await gitUtils.isGitRepository();
  } catch (error) {
    return false;
  }
});

ipcMain.handle("git-load-repository", async (_, repoPath: string) => {
  try {
    const gitUtils = new GitUtils(repoPath);

    const [
      branches,
      remoteUrl,
      currentBranch,
      collaborators,
      totalCommits,
      codeLines,
      healthIssues,
    ] = await Promise.all([
      gitUtils.getBranches(),
      gitUtils.getRemoteUrl(),
      gitUtils.getCurrentBranch(),
      gitUtils.getCollaborators(),
      gitUtils.getTotalCommits(),
      getCodeLineCount(repoPath),
      checkRepositoryHealth(repoPath),
    ]);

    const repoName = repoPath.split(path.sep).pop() || repoPath;

    // Save repository to recent list
    addRepository(repoPath, repoName);

    return {
      path: repoPath,
      name: repoName,
      currentBranch,
      branches,
      remoteUrl,
      collaborators,
      totalCommits,
      codeLines,
      healthIssues,
    };
  } catch (error) {
    throw new Error(`Failed to load repository: ${error.message}`);
  }
});

ipcMain.handle(
  "git-delete-branch",
  async (_, repoPath: string, branchName: string, force: boolean = false) => {
    try {
      const gitUtils = new GitUtils(repoPath);
      return await gitUtils.deleteBranch(branchName, force);
    } catch (error) {
      return false;
    }
  }
);

ipcMain.handle(
  "git-get-inactive-branches",
  async (_, repoPath: string, days: number = 30) => {
    try {
      const gitUtils = new GitUtils(repoPath);
      return await gitUtils.getInactiveBranches(days);
    } catch (error) {
      return [];
    }
  }
);

ipcMain.handle("git-get-commit-stats", async (_, repoPath: string) => {
  try {
    const gitUtils = new GitUtils(repoPath);
    return await gitUtils.getCommitStats();
  } catch (error) {
    return [];
  }
});

ipcMain.handle("git-get-config", async (_, repoPath: string) => {
  try {
    const gitUtils = new GitUtils(repoPath);
    return await gitUtils.getGitConfig();
  } catch (error) {
    return { userName: null, userEmail: null };
  }
});

ipcMain.handle(
  "git-set-config",
  async (_, repoPath: string, userName?: string, userEmail?: string) => {
    try {
      const gitUtils = new GitUtils(repoPath);
      return await gitUtils.setGitConfig(userName, userEmail);
    } catch (error) {
      console.error("Error setting git config:", error);
      return false;
    }
  }
);

// Repository management
ipcMain.handle("get-saved-repositories", () => {
  return loadSavedRepositories();
});

ipcMain.handle("remove-repository", (_, repoPath: string) => {
  const repositories = loadSavedRepositories();
  const filtered = repositories.filter((repo) => repo.path !== repoPath);
  saveSavedRepositories(filtered);
  return true;
});

ipcMain.handle("get-last-repository", () => {
  const repositories = loadSavedRepositories();
  return repositories.length > 0 ? repositories[0] : null;
});
