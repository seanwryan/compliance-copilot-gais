import React, { useState, useEffect } from 'react';
import { TopNav } from './TopNav';
import { SideNav } from './SideNav';
import { RightRail } from './RightRail';
import { CopilotChat } from './CopilotChat';
import { Dashboard } from './Dashboard';
import { Job } from '../types';
import { api } from '../lib/api';
import { ToastProvider } from './ui/Toast';

const LayoutContent: React.FC = () => {
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  
  // Fetch initial jobs and restore selection state
  useEffect(() => {
    const init = async () => {
      try {
        const jobList = await api.jobs.list('ACTIVE');
        setJobs(jobList);
        
        // Priority: 1. URL Param, 2. LocalStorage, 3. First available job
        const params = new URLSearchParams(window.location.search);
        const urlProjectId = params.get('projectId');
        let localProjectId = null;
        try {
            localProjectId = localStorage.getItem('lastProjectId');
        } catch (e) {
            console.debug('LocalStorage access blocked');
        }

        let projectIdToSelect = '';

        if (urlProjectId && jobList.find(j => j.id === urlProjectId)) {
          projectIdToSelect = urlProjectId;
        } else if (localProjectId && jobList.find(j => j.id === localProjectId)) {
          projectIdToSelect = localProjectId;
        } else if (jobList.length > 0) {
          projectIdToSelect = jobList[0].id;
        }

        if (projectIdToSelect) {
            handleProjectChange(projectIdToSelect, false);
        }
      } catch (e) {
        console.error("Failed to load jobs", e);
      }
    };
    init();
  }, []);

  const handleProjectChange = (id: string, updateState = true) => {
    if (updateState) {
        setSelectedProjectId(id);
    } else {
        // Just setting initial state without triggering effect loops if needed
        setSelectedProjectId(id);
    }
    
    // Persist state
    try {
        localStorage.setItem('lastProjectId', id);
    } catch (e) {
        // Ignore local storage errors
    }

    try {
        const url = new URL(window.location.href);
        url.searchParams.set('projectId', id);
        window.history.pushState({}, '', url.toString());
    } catch (e) {
        // Ignore pushState errors in blob/sandboxed environments
        console.debug('History API not supported in this environment');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-inter">
      {jobs.length > 0 && (
      <TopNav 
        onMenuClick={() => setIsSideNavOpen(!isSideNavOpen)} 
        onCopilotClick={() => setIsCopilotOpen(!isCopilotOpen)}
        projects={jobs}
        selectedProjectId={selectedProjectId}
        onProjectChange={(id) => handleProjectChange(id)}
      />
      )}
      
      <SideNav 
        isOpen={isSideNavOpen} 
        onClose={() => setIsSideNavOpen(false)} 
      />
      
      <main className={`
        pt-16 min-h-screen transition-all duration-300
        lg:pl-64 xl:pr-80
      `}>
        {selectedProjectId ? (
          <Dashboard selectedProjectId={selectedProjectId} />
        ) : (
          <div className="p-8 flex items-center justify-center h-[50vh]">
            <div className="animate-pulse flex flex-col items-center">
              <div className="h-4 w-32 bg-slate-200 rounded mb-4"></div>
              <div className="h-2 w-48 bg-slate-100 rounded"></div>
            </div>
          </div>
        )}
      </main>

      <RightRail />

      <CopilotChat 
        isOpen={isCopilotOpen} 
        onClose={() => setIsCopilotOpen(false)}
        projects={jobs}
        issues={[]} 
      />
    </div>
  );
};

export const Layout: React.FC = () => {
    return (
        <ToastProvider>
            <LayoutContent />
        </ToastProvider>
    )
}