import React from 'react';
import { Bell, Menu, User } from 'lucide-react';
import { Button } from './ui/Button';
import { Job } from '../types';
import { ProjectSwitcher } from './dashboard/ProjectSwitcher';

interface TopNavProps {
  onMenuClick: () => void;
  onCopilotClick: () => void;
  projects: Job[];
  selectedProjectId: string;
  onProjectChange: (id: string) => void;
}

export const TopNav: React.FC<TopNavProps> = ({ 
  onMenuClick, 
  onCopilotClick, 
  projects, 
  selectedProjectId, 
  onProjectChange 
}) => {
  return (
    <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md fixed top-0 left-0 right-0 z-50 px-4 lg:px-6 flex items-center justify-between">
      <div className="flex items-center gap-4 lg:gap-8">
        <button onClick={onMenuClick} className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-md">
          <Menu className="w-6 h-6" />
        </button>
        
        {/* Logo Section */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-sm shadow-blue-200">
            C
          </div>
          <span className="text-lg font-bold text-slate-900 hidden sm:block tracking-tight">
            Compliance Copilot
          </span>
        </div>

        {/* Project Switcher */}
        <ProjectSwitcher 
          projects={projects} 
          selectedProjectId={selectedProjectId} 
          onProjectChange={onProjectChange} 
        />
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 sm:gap-4">
        <Button 
          variant="secondary" 
          size="sm" 
          className="hidden md:flex bg-slate-100 hover:bg-slate-200 border-0 text-slate-600"
          onClick={onCopilotClick}
        >
          ✨ Ask Copilot
        </Button>

        <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>

        <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full ring-2 ring-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-2 cursor-pointer">
           <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600">
             <User className="w-4 h-4" />
           </div>
        </div>
      </div>
    </header>
  );
};