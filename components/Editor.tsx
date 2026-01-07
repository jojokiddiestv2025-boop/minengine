
import React, { useState, useEffect, useRef } from 'react';
import { MinEngineProject, BlockType, Sprite, UITheme } from '../types';
import Block from './Block';
import { BLOCK_COLORS } from '../constants';
import { StorageService } from '../services/storage';
import { Play, Square, Save, Download, Upload, Plus, Trash2, Settings, User } from 'lucide-react';

interface EditorProps {
  project: MinEngineProject;
  theme: UITheme;
  onSave: (p: MinEngineProject) => void;
}

const Editor: React.FC<EditorProps> = ({ project, theme, onSave }) => {
  const [activeSprite, setActiveSprite] = useState<Sprite>(project.sprites[0]);
  const [isProjectRunning, setIsProjectRunning] = useState(false);
  const [activeCategory, setActiveCategory] = useState<BlockType>('motion');

  const stageRef = useRef<HTMLDivElement>(null);

  const categories: { type: BlockType; label: string }[] = [
    { type: 'motion', label: 'Motion' },
    { type: 'looks', label: 'Looks' },
    { type: 'sound', label: 'Sound' },
    { type: 'events', label: 'Events' },
    { type: 'control', label: 'Control' },
    { type: 'sensing', label: 'Sensing' },
    { type: 'operators', label: 'Operators' },
    { type: 'variables', label: 'Variables' },
  ];

  const handleExport = () => {
    const data = JSON.stringify(project, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.metadata.title}.minengine`;
    link.click();
  };

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ backgroundColor: theme.backgroundColor }}>
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-white border-b shadow-sm z-10">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">M</div>
          <input
            type="text"
            className="font-semibold text-gray-700 bg-transparent border-none focus:ring-0 text-lg"
            defaultValue={project.metadata.title}
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsProjectRunning(true)}
            className="flex items-center gap-2 px-4 py-1.5 bg-green-500 hover:bg-green-600 text-white rounded-full font-medium transition-colors"
          >
            <Play size={16} fill="white" /> Run
          </button>
          <button
            onClick={() => setIsProjectRunning(false)}
            className="flex items-center gap-2 px-4 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full font-medium transition-colors"
          >
            <Square size={16} fill="white" /> Stop
          </button>
          <div className="h-6 w-px bg-gray-200 mx-2" />
          <button onClick={() => onSave(project)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors" title="Save Project">
            <Save size={20} />
          </button>
          <button onClick={handleExport} className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors" title="Export .minengine">
            <Download size={20} />
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Block Palette */}
        {theme.showEditorPanels.blocks && (
          <div className="w-64 bg-white border-r flex flex-col h-full shadow-sm overflow-hidden">
            <div className="flex h-full">
              {/* Categories Sidebar */}
              <div className="w-16 bg-gray-50 border-r flex flex-col items-center py-4 gap-4">
                {categories.map((cat) => (
                  <button
                    key={cat.type}
                    onClick={() => setActiveCategory(cat.type)}
                    className="flex flex-col items-center gap-1 group"
                  >
                    <div
                      className={`w-6 h-6 rounded-full transition-transform group-hover:scale-110 ${activeCategory === cat.type ? 'ring-2 ring-offset-2 ring-gray-400' : ''}`}
                      style={{ backgroundColor: BLOCK_COLORS[cat.type] }}
                    />
                    <span className="text-[10px] font-medium text-gray-500">{cat.label}</span>
                  </button>
                ))}
              </div>
              {/* Blocks Flyout */}
              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">{activeCategory}</h3>
                <div className="space-y-4">
                  <Block type={activeCategory} label="Move 10 steps" />
                  <Block type={activeCategory} label="Turn 15 degrees" />
                  <Block type={activeCategory} label="Go to random position" />
                  <Block type={activeCategory} label="Say Hello!" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Workspace */}
        <div className="flex-1 relative bg-gray-50 overflow-hidden" style={{ backgroundImage: 'radial-gradient(#ddd 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
          <div className="absolute top-4 left-4 p-4 bg-white/80 backdrop-blur rounded-xl border shadow-sm">
             <p className="text-xs text-gray-400 font-mono">DRAG BLOCKS HERE</p>
          </div>
          {/* Mock script */}
          <div className="absolute top-20 left-20 space-y-1">
             <Block type="events" label="When Flag Clicked" />
             <Block type="control" label="Forever" />
             <div className="ml-4 space-y-1">
                <Block type="motion" label="Move 10 steps" />
                <Block type="motion" label="If on edge, bounce" />
             </div>
          </div>
        </div>

        {/* Stage & Asset Management */}
        <div className="w-96 flex flex-col border-l bg-white">
          {/* Stage Area */}
          <div className="p-4 bg-gray-100 aspect-video flex items-center justify-center overflow-hidden">
            <div
              ref={stageRef}
              className="w-full h-full bg-white shadow-inner relative flex items-center justify-center border-2 border-gray-200 overflow-hidden"
            >
              <img
                src={activeSprite.costumeUrl}
                alt={activeSprite.name}
                className="absolute transition-all duration-200"
                style={{
                  transform: `translate(${activeSprite.x}px, ${activeSprite.y}px) rotate(${activeSprite.direction}deg) scale(${activeSprite.size / 100})`,
                  opacity: activeSprite.visible ? 1 : 0
                }}
              />
            </div>
          </div>

          {/* Sprite Settings */}
          <div className="p-4 border-b space-y-3">
             <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-gray-600">Sprite: {activeSprite.name}</span>
                <div className="flex gap-2">
                   <button className="p-1 hover:bg-gray-100 rounded"><Trash2 size={16} className="text-red-500" /></button>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-4 text-xs font-medium text-gray-500">
                <div className="flex items-center gap-2">X: <input className="w-full p-1 border rounded" value={activeSprite.x} readOnly /></div>
                <div className="flex items-center gap-2">Y: <input className="w-full p-1 border rounded" value={activeSprite.y} readOnly /></div>
                <div className="flex items-center gap-2">Size: <input className="w-full p-1 border rounded" value={activeSprite.size} readOnly /></div>
                <div className="flex items-center gap-2">Dir: <input className="w-full p-1 border rounded" value={activeSprite.direction} readOnly /></div>
             </div>
          </div>

          {/* Sprite List */}
          <div className="flex-1 overflow-y-auto p-4">
             <div className="grid grid-cols-3 gap-3">
               {project.sprites.map(s => (
                 <div
                   key={s.id}
                   onClick={() => setActiveSprite(s)}
                   className={`aspect-square rounded-lg border-2 flex flex-col items-center justify-center p-2 cursor-pointer transition-all ${activeSprite.id === s.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                 >
                   <img src={s.costumeUrl} className="w-12 h-12 object-contain mb-1" />
                   <span className="text-[10px] font-bold truncate w-full text-center">{s.name}</span>
                 </div>
               ))}
               <button className="aspect-square rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center p-2 hover:bg-gray-50 transition-all text-gray-400">
                  <Plus size={20} />
                  <span className="text-[10px] font-bold">New</span>
               </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Editor;
