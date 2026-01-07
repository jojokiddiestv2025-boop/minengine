
import React from 'react';
import { UITheme } from '../types';
import { Monitor, Palette, Layout, Eye, Save, RotateCcw } from 'lucide-react';

interface AdminPanelProps {
  theme: UITheme;
  onChange: (t: UITheme) => void;
  onReset: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ theme, onChange, onReset }) => {
  const handleUpdate = (updates: Partial<UITheme>) => {
    onChange({ ...theme, ...updates });
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="bg-indigo-600 p-8 text-white">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Monitor size={24} /> Admin Visual Studio
          </h1>
          <p className="opacity-80 mt-1">Configure global platform styles and runtime configurations.</p>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <section className="space-y-6">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <Palette size={16} /> Look & Feel
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Theme Name</label>
                <input
                  type="text"
                  value={theme.name}
                  onChange={(e) => handleUpdate({ name: e.target.value })}
                  className="w-full p-2 border rounded-lg focus:ring-2 ring-indigo-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Primary Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={theme.primaryColor}
                      onChange={(e) => handleUpdate({ primaryColor: e.target.value })}
                      className="w-10 h-10 p-1 bg-white border rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={theme.primaryColor}
                      onChange={(e) => handleUpdate({ primaryColor: e.target.value })}
                      className="flex-1 p-2 border rounded-lg text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Surface Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={theme.surfaceColor}
                      onChange={(e) => handleUpdate({ surfaceColor: e.target.value })}
                      className="w-10 h-10 p-1 bg-white border rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={theme.surfaceColor}
                      onChange={(e) => handleUpdate({ surfaceColor: e.target.value })}
                      className="flex-1 p-2 border rounded-lg text-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Layout Mode</label>
                <select
                  value={theme.layoutMode}
                  onChange={(e) => handleUpdate({ layoutMode: e.target.value as any })}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="classic">Classic (Standard)</option>
                  <option value="compact">Compact (Dense)</option>
                  <option value="beginner">Beginner (Simplified)</option>
                </select>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <Layout size={16} /> Visibility Controls
            </h2>

            <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
              {Object.entries(theme.showEditorPanels).map(([key, value]) => (
                <label key={key} className="flex items-center justify-between cursor-pointer group">
                  <span className="text-sm font-medium text-gray-700 capitalize">{key} Panel</span>
                  <div
                    onClick={() => handleUpdate({ showEditorPanels: { ...theme.showEditorPanels, [key]: !value } })}
                    className={`w-12 h-6 rounded-full relative transition-colors ${value ? 'bg-green-500' : 'bg-gray-300'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${value ? 'left-7' : 'left-1'}`} />
                  </div>
                </label>
              ))}
            </div>

            <div className="pt-6 border-t flex flex-col gap-3">
               <button onClick={onReset} className="w-full flex items-center justify-center gap-2 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold transition-all">
                  <RotateCcw size={18} /> Roll Back to Default
               </button>
               <button className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all">
                  <Save size={18} /> Publish Theme Globally
               </button>
            </div>
          </section>
        </div>

        <div className="bg-amber-50 p-6 border-t border-amber-100 flex items-start gap-4">
           <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
              <Eye size={20} />
           </div>
           <div>
              <p className="text-sm font-bold text-amber-900">Live Preview Mode Active</p>
              <p className="text-xs text-amber-700">Changes are being applied to your current session in real-time. Click 'Publish' to make them visible to all users.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
