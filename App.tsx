
import React, { useState, useEffect } from 'react';
import { MinEngineProject, UITheme, User } from './types';
import { StorageService } from './services/storage';
import { DEFAULT_THEME, DEFAULT_PROJECT_TEMPLATE } from './constants';
import Editor from './components/Editor';
import CommunityHub from './components/CommunityHub';
import AdminPanel from './components/AdminPanel';
import { LayoutGrid, Code2, ShieldAlert, User as UserIcon, LogOut, ChevronRight } from 'lucide-react';

enum View {
  HUB = 'hub',
  EDITOR = 'editor',
  ADMIN = 'admin',
  LOGIN = 'login'
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HUB);
  const [user, setUser] = useState<User | null>(StorageService.getUser());
  const [projects, setProjects] = useState<MinEngineProject[]>(StorageService.getProjects());
  const [activeProject, setActiveProject] = useState<MinEngineProject | null>(null);
  const [theme, setTheme] = useState<UITheme>(StorageService.getTheme());

  // Mock initial projects if none exist
  useEffect(() => {
    if (projects.length === 0) {
      const demoProject = DEFAULT_PROJECT_TEMPLATE("Global Admin", "sys-admin");
      demoProject.metadata.title = "Space Odyssey";
      const demoProjects = [demoProject];
      setProjects(demoProjects);
      localStorage.setItem('minengine_projects', JSON.stringify(demoProjects));
    }
  }, []);

  const handleLogin = () => {
    const mockUser: User = {
      id: 'usr-123',
      username: 'CreativeMind',
      avatar: 'https://picsum.photos/seed/user/100/100',
      role: 'admin',
      bio: 'Block-coding enthusiast.',
      joinedDate: new Date().toISOString()
    };
    StorageService.setUser(mockUser);
    setUser(mockUser);
    setCurrentView(View.HUB);
  };

  const handleLogout = () => {
    StorageService.setUser(null);
    setUser(null);
    setCurrentView(View.HUB);
  };

  const startNewProject = () => {
    const author = user?.username || "Guest";
    const authorId = user?.id || "guest-id";
    const newProj = DEFAULT_PROJECT_TEMPLATE(author, authorId);
    setActiveProject(newProj);
    setCurrentView(View.EDITOR);
  };

  const saveProject = (p: MinEngineProject) => {
    StorageService.saveProject(p);
    setProjects(StorageService.getProjects());
    alert("Project saved successfully!");
  };

  const updateTheme = (newTheme: UITheme) => {
    setTheme(newTheme);
    StorageService.saveTheme(newTheme);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: theme.fontFamily }}>
      {/* Global Navigation */}
      <nav className="bg-white border-b px-6 py-3 flex items-center justify-between z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView(View.HUB)}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-xl italic">M</div>
            <span className="font-bold text-xl tracking-tight text-gray-900">MinEngine</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentView(View.HUB)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${currentView === View.HUB ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500 hover:bg-gray-100'}`}
            >
              <LayoutGrid size={18} /> Community Hub
            </button>
            <button
              onClick={() => startNewProject()}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${currentView === View.EDITOR ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500 hover:bg-gray-100'}`}
            >
              <Code2 size={18} /> Create
            </button>
            {user?.role === 'admin' && (
              <button
                onClick={() => setCurrentView(View.ADMIN)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${currentView === View.ADMIN ? 'bg-red-50 text-red-600' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                <ShieldAlert size={18} /> Visual Editor
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3 bg-gray-50 p-1.5 pr-4 rounded-full border">
               <img src={user.avatar} className="w-8 h-8 rounded-full border border-gray-200" alt="avatar" />
               <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-900">{user.username}</span>
                  <span className="text-[10px] text-gray-500 font-medium capitalize leading-none">{user.role}</span>
               </div>
               <button onClick={handleLogout} className="ml-2 p-1 hover:bg-gray-200 rounded text-gray-400">
                  <LogOut size={14} />
               </button>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg shadow-indigo-100 transition-all flex items-center gap-2"
            >
              <UserIcon size={16} /> Sign In
            </button>
          )}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative" style={{ backgroundColor: theme.backgroundColor }}>
        {currentView === View.HUB && (
          <CommunityHub
            projects={projects}
            onSelect={(p) => { setActiveProject(p); setCurrentView(View.EDITOR); }}
          />
        )}

        {currentView === View.EDITOR && activeProject && (
          <Editor
            project={activeProject}
            theme={theme}
            onSave={saveProject}
          />
        )}

        {currentView === View.ADMIN && (
          <AdminPanel
            theme={theme}
            onChange={updateTheme}
            onReset={() => updateTheme(DEFAULT_THEME)}
          />
        )}

        {/* Info/Docs Modal for user reference (bonus architectural visibility) */}
        <div className="fixed bottom-4 right-4 z-[9999]">
           <button
             onClick={() => alert(`
               MinEngine System Architecture:
               ---------------------------
               File Format: .minengine (JSON)
               Frontend: React 18 + Tailwind
               State: JSON LocalStorage / Auto-save
               UI Layer: Visual Editor injects Global Theme JSON
               Engine: Block interpreter (Stage-Canvas logic)

               API Examples:
               POST /api/projects/upload
               GET /api/community/explore
               PATCH /api/admin/theme
             `)}
             className="w-12 h-12 bg-white border shadow-xl rounded-full flex items-center justify-center text-indigo-600 hover:scale-110 transition-transform"
           >
              <ChevronRight size={24} />
           </button>
        </div>
      </main>
    </div>
  );
};

export default App;
