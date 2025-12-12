import React from 'react';
import { LayoutDashboard, Briefcase, FileText, FolderOpen, Settings, HelpCircle, LifeBuoy } from 'lucide-react';

interface SideNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <button 
    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 
    ${active 
      ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' 
      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { 
      className: `w-5 h-5 ${active ? 'text-white' : 'text-slate-400 group-hover:text-white'}` 
    })}
    {label}
  </button>
);

export const SideNav: React.FC<SideNavProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-16 bottom-0 left-0 w-64 bg-slate-900 border-r border-slate-800 z-40
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-4 space-y-1">
          <div className="px-3 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
            Menu
          </div>
          <NavItem icon={<LayoutDashboard />} label="Dashboard" active />
          <NavItem icon={<Briefcase />} label="Projects" />
          <NavItem icon={<FileText />} label="Pay Apps" />
          <NavItem icon={<FolderOpen />} label="Documents" />
          
          <div className="px-3 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 mt-6">
            Settings
          </div>
          <NavItem icon={<Settings />} label="Settings" />
        </div>

        <div className="absolute bottom-0 left-0 w-full p-4 border-t border-slate-800 bg-slate-900">
          <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-1.5 bg-slate-700 rounded-md">
                <LifeBuoy className="w-4 h-4 text-blue-400" />
              </div>
              <span className="text-sm font-medium text-slate-200">Need Help?</span>
            </div>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Check our docs or contact support for assistance.
            </p>
            <button className="w-full bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-medium py-2 rounded-lg transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};