
import React from 'react';
import { MinEngineProject } from '../types';
import { Heart, MessageCircle, GitBranch, User, Clock } from 'lucide-react';

interface HubProps {
  projects: MinEngineProject[];
  onSelect: (p: MinEngineProject) => void;
}

const CommunityHub: React.FC<HubProps> = ({ projects, onSelect }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Community Projects</h1>
          <p className="text-gray-500">Explore, remix, and share what you've built.</p>
        </div>
        <div className="flex gap-4">
           <div className="relative">
              <input
                type="text"
                placeholder="Search projects..."
                className="pl-10 pr-4 py-2 bg-white border rounded-full text-sm focus:ring-2 ring-indigo-500 outline-none w-64"
              />
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {projects.length > 0 ? projects.map(project => (
          <div
            key={project.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group cursor-pointer flex flex-col"
            onClick={() => onSelect(project)}
          >
            <div className="aspect-video bg-indigo-50 relative overflow-hidden">
               <img
                 src={`https://picsum.photos/seed/${project.id}/400/225`}
                 className="w-full h-full object-cover transition-transform group-hover:scale-105"
                 alt={project.metadata.title}
               />
               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 bg-white rounded-full font-bold text-gray-900 text-sm shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">See Inside</span>
               </div>
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <h3 className="font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">{project.metadata.title}</h3>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                  <User size={12} className="text-gray-500" />
                </div>
                <span className="text-xs font-medium text-gray-600">{project.metadata.author}</span>
              </div>
              <div className="flex items-center justify-between text-gray-400 mt-auto pt-4 border-t border-gray-50">
                <div className="flex items-center gap-3 text-xs">
                   <span className="flex items-center gap-1"><Heart size={14} /> 12</span>
                   <span className="flex items-center gap-1"><MessageCircle size={14} /> 4</span>
                   <span className="flex items-center gap-1"><GitBranch size={14} /> 2</span>
                </div>
                <div className="flex items-center gap-1 text-[10px]">
                   <Clock size={12} /> {new Date(project.metadata.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        )) : (
          <div className="col-span-full py-20 text-center">
             <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <GitBranch size={32} className="text-gray-300" />
             </div>
             <p className="text-gray-500 font-medium">No projects shared yet. Be the first!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityHub;
