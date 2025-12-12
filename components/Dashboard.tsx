import React, { useState, useEffect } from 'react';
import { ProjectSnapshot } from './ProjectSnapshot';
import { ActionCenter } from './ActionCenter';
import { Card } from './ui/Card';
import { Job, DashboardStats, DashboardActions, ActivityLog, ActionItem } from '../types';
import { api } from '../lib/api';
import { Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { ComplianceUploadModal } from './ComplianceUploadModal';
import { CustomTemplateUploadModal } from './jobs/CustomTemplateUploadModal';
import { Skeleton } from './ui/Skeleton';
import { Button } from './ui/Button';
import { useToast } from './ui/Toast';

interface DashboardProps {
  selectedProjectId: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ selectedProjectId }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [actions, setActions] = useState<DashboardActions>({ blockingIssues: [], nextActions: [] });
  const [activity, setActivity] = useState<ActivityLog[]>([]);
  const [currentJob, setCurrentJob] = useState<Job | null>(null);
  
  // Modal states
  const [selectedIssue, setSelectedIssue] = useState<ActionItem | null>(null);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showComplianceModal, setShowComplianceModal] = useState(false);

  const { addToast } = useToast();

  const loadDashboardData = async () => {
    setLoading(true);
    setError(false);
    try {
      const [fetchedStats, fetchedActions, fetchedActivity, job] = await Promise.all([
        api.dashboard.getStats(selectedProjectId),
        api.dashboard.getActions(selectedProjectId),
        api.dashboard.getActivity(selectedProjectId),
        api.jobs.get(selectedProjectId)
      ]);

      setStats(fetchedStats);
      setActions(fetchedActions);
      setActivity(fetchedActivity);
      if (job) setCurrentJob(job);
    } catch (error) {
      console.error("Failed to fetch dashboard data", error);
      setError(true);
      addToast("Failed to load dashboard data. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedProjectId) {
      loadDashboardData();
    }
  }, [selectedProjectId]);

  const handleFixIssue = (action: ActionItem) => {
    setSelectedIssue(action);
    if (action.issueType === 'lienWaiverTemplate') {
      setShowTemplateModal(true);
    } else if (action.issueType === 'coi' || action.issueType === 'compliance') {
      setShowComplianceModal(true);
    } else {
      // Simulate navigation for demo
      addToast(`Navigating to ${action.actionUrl}...`, "info");
    }
  };

  const handleIssueResolved = (id: string) => {
    addToast("Issue resolved successfully!", "success");
    setShowComplianceModal(false);
    setSelectedIssue(null);
    // Refresh actions to clear the resolved issue
    loadDashboardData();
  };

  const handleTemplateUploadSuccess = () => {
    addToast("Template uploaded successfully!", "success");
    // Refresh to update state
    loadDashboardData();
  };

  if (error) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center text-center p-4">
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <AlertCircle className="w-6 h-6 text-red-600" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Unable to load dashboard</h3>
        <p className="text-slate-500 max-w-sm mb-6">
          We encountered an error while fetching your project data. Please check your connection and try again.
        </p>
        <Button onClick={loadDashboardData} className="flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto space-y-8">
      
      {/* 5.3.1 This Month Stats Card (Full Width) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 lg:p-8">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6">This Month Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-100">
           {loading ? (
             <>
               <div className="px-4 first:pl-0 space-y-2">
                 <Skeleton className="h-8 w-24" />
                 <Skeleton className="h-4 w-16" />
               </div>
               <div className="px-4 space-y-2">
                 <Skeleton className="h-8 w-24" />
                 <Skeleton className="h-4 w-32" />
               </div>
               <div className="px-4 space-y-2">
                 <Skeleton className="h-8 w-24" />
                 <Skeleton className="h-4 w-32" />
               </div>
             </>
           ) : stats ? (
             <>
               <div className="px-4 first:pl-0">
                 <div className="flex items-end gap-3 mb-1">
                   <span className="text-3xl font-bold text-slate-900">${stats.totalBilled.toLocaleString()}</span>
                   <span className="text-sm font-semibold text-green-600 mb-1.5 bg-green-50 px-1.5 py-0.5 rounded">+{stats.totalBilledChange}% ↗</span>
                 </div>
                 <p className="text-sm text-slate-500">Total Billed</p>
               </div>
               
               <div className="px-4 pt-4 md:pt-0">
                 <div className="flex items-end gap-3 mb-1">
                   <span className="text-3xl font-bold text-slate-900">{stats.payAppsCount}</span>
                   <span className="text-sm font-medium text-slate-400 mb-1.5">Applications</span>
                 </div>
                 <p className="text-sm text-slate-500">Pay Apps Generated</p>
               </div>

               <div className="px-4 pt-4 md:pt-0">
                 <div className="flex items-end gap-3 mb-1">
                   <span className="text-3xl font-bold text-slate-900">{stats.averageDaysToPay}</span>
                   <span className="text-sm font-medium text-slate-400 mb-1.5">Days</span>
                 </div>
                 <p className="text-sm text-slate-500">Avg. Time to Payment</p>
               </div>
             </>
           ) : null}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* 5.3.2 Project Snapshot (8 cols) */}
        <div className="xl:col-span-8 h-full min-h-[300px]">
          <ProjectSnapshot job={currentJob!} isLoading={loading} />
        </div>

        {/* 5.3.3 Action Center (4 cols) */}
        <div className="xl:col-span-4 h-full min-h-[300px]">
          <ActionCenter actions={actions} onFixIssue={handleFixIssue} isLoading={loading} />
        </div>
      </div>

      {/* 5.3.4 Recent Activity (Full Width) */}
      <Card>
        <div className="flex items-center justify-between mb-6">
           <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
           <button className="text-sm text-slate-500 hover:text-slate-900">Filter</button>
        </div>
        
        <div className="space-y-8 pl-2">
          {loading ? (
             Array.from({length: 4}).map((_, i) => (
                <div key={i} className="flex gap-4">
                  <Skeleton className="w-3 h-3 rounded-full mt-1.5" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
             ))
          ) : (
            activity.map((item, index) => (
              <div key={item.id} className="relative pl-8">
                {/* Line */}
                {index !== activity.length - 1 && (
                  <div className="absolute left-[5px] top-3 bottom-[-24px] w-px bg-slate-200"></div>
                )}
                
                {/* Dot */}
                <div className={`
                  absolute left-0 top-1.5 w-3 h-3 rounded-full ring-4 ring-white
                  ${item.type === 'payAppPaid' ? 'bg-green-500' : 
                    item.type === 'complianceCheck' ? 'bg-amber-500' : 
                    item.type === 'payAppGenerated' ? 'bg-blue-500' : 'bg-slate-300'}
                `}></div>

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.description}</p>
                    {item.metadata?.amount && (
                      <p className="text-xs text-slate-500 mt-1">Funds of ${item.metadata.amount.toLocaleString()} received.</p>
                    )}
                  </div>
                  <span className="text-xs text-slate-400 whitespace-nowrap">
                      {new Date(item.timestamp).toLocaleDateString(undefined, {month:'short', day: 'numeric'})}
                  </span>
                </div>
              </div>
            ))
          )}
          
          {!loading && activity.length > 0 && (
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700 pl-8 pt-2">
              View full history →
            </button>
          )}
        </div>
      </Card>

      {/* Modals */}
      {selectedIssue && showComplianceModal && (
        <ComplianceUploadModal 
          issue={selectedIssue} 
          onClose={() => { setShowComplianceModal(false); setSelectedIssue(null); }} 
          onResolve={handleIssueResolved}
        />
      )}
      
      {selectedIssue && showTemplateModal && currentJob && (
        <CustomTemplateUploadModal 
          open={showTemplateModal}
          onOpenChange={(open) => {
             setShowTemplateModal(open);
             if (!open) setSelectedIssue(null);
          }}
          projectId={currentJob.id}
          projectName={currentJob.name}
          onUploadSuccess={handleTemplateUploadSuccess}
        />
      )}
    </div>
  );
};