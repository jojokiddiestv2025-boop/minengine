
import { MinEngineProject, UITheme, User } from '../types';
import { DEFAULT_THEME } from '../constants';

const KEYS = {
  PROJECTS: 'minengine_projects',
  THEMES: 'minengine_themes',
  ACTIVE_THEME: 'minengine_active_theme',
  USER: 'minengine_user',
};

export const StorageService = {
  getProjects: (): MinEngineProject[] => {
    const data = localStorage.getItem(KEYS.PROJECTS);
    return data ? JSON.parse(data) : [];
  },

  saveProject: (project: MinEngineProject) => {
    const projects = StorageService.getProjects();
    const index = projects.findIndex(p => p.id === project.id);
    if (index > -1) {
      projects[index] = { ...project, metadata: { ...project.metadata, updatedAt: new Date().toISOString() } };
    } else {
      projects.push(project);
    }
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
  },

  getTheme: (): UITheme => {
    const theme = localStorage.getItem(KEYS.ACTIVE_THEME);
    return theme ? JSON.parse(theme) : DEFAULT_THEME;
  },

  saveTheme: (theme: UITheme) => {
    localStorage.setItem(KEYS.ACTIVE_THEME, JSON.stringify(theme));
  },

  getUser: (): User | null => {
    const user = localStorage.getItem(KEYS.USER);
    return user ? JSON.parse(user) : null;
  },

  setUser: (user: User | null) => {
    if (user) {
      localStorage.setItem(KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.USER);
    }
  }
};
