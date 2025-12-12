import React from 'react';
import { ChevronDown, PlusCircle } from 'lucide-react';
import { Job } from '../../types';

interface ProjectSwitcherProps {
  projects: Job[];
  selectedProjectId: string;
  onProjectChange: (id: string) => void;
}

export const ProjectSwitcher: React.FC<ProjectSwitcherProps> = ({
  projects,
  selectedProjectId,
  onProjectChange,
}) => {
  const selectedProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'bg-green-500';
      case 'warning': return 'bg-amber-500';
      case 'blocking': return 'bg-red-500';
      default: return 'bg-slate-300';
    }
  };

  if (!selectedProject) return null;

  return (
    <div className="hidden md:flex items-center">
      <div className="h-6 w-px bg-slate-200 mx-4"></div>
      <div className="relative group">
        <button className="flex items-center gap-3 px-3 py-1.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all">
          <div className={`w-2 h-2 rounded-full ${getStatusColor(selectedProject.readinessStatus)}`} />
          <div className="flex flex-col items-start">
            <span className="text-[10px] uppercase font-bold text-slate-400 leading-none mb-0.5">Current Project</span>
            <span className="text-sm font-semibold text-slate-700 leading-none">{selectedProject.name}</span>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-400 ml-2" />
        </button>
        
        {/* Dropdown Menu */}
        <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden hidden group-hover:block animate-in fade-in zoom-in-95 duration-200">
          <div className="py-1">
            {projects.map(p => (
              <button 
                key={p.id}
                onClick={() => onProjectChange(p.id)}
                className={`w-full px-4 py-2.5 text-left text-sm hover:bg-slate-50 flex items-center gap-3
                  ${p.id === selectedProjectId ? 'bg-blue-50/50 text-blue-700' : 'text-slate-700'}
                `}
              >
                 <div className={`w-2 h-2 rounded-full ${getStatusColor(p.readinessStatus)}`} />
                 {p.name}
              </button>
            ))}
            <div className="h-px bg-slate-100 my-1"></div>
            <button className="w-full px-4 py-2.5 text-left text-sm text-blue-600 hover:bg-blue-50 flex items-center gap-3 font-medium">
              <PlusCircle className="w-4 h-4" />
              Add New Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};