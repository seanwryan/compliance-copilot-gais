import React from 'react';
import { ArrowUpRight, AlertTriangle, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card } from './ui/Card';
import { Job } from '../types';
import { Skeleton } from './ui/Skeleton';

interface ProjectSnapshotProps {
  job: Job;
  isLoading?: boolean;
}

export const ProjectSnapshot: React.FC<ProjectSnapshotProps> = ({ job, isLoading = false }) => {
  if (isLoading) {
    return (
      <Card className="h-full flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Skeleton className="h-7 w-48" />
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
            <Skeleton className="h-4 w-64 mt-2" />
          </div>
        </div>
        <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i}>
              <Skeleton className="h-3 w-16 mb-2" />
              <Skeleton className="h-6 w-24 mb-1" />
              <Skeleton className="h-3 w-20" />
            </div>
          ))}
        </div>
        <div className="px-6 pb-6 mt-auto">
           <Skeleton className="h-4 w-full mb-2" />
           <Skeleton className="h-2 w-full" />
        </div>
      </Card>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'text-green-600 bg-green-50 border-green-200';
      case 'warning': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'blocking': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'ready': return 'All Good';
      case 'warning': return 'Attention Needed';
      case 'blocking': return 'Action Required';
      default: return 'Unknown';
    }
  };

  const statusBadge = (
    <div className={`px-2.5 py-0.5 rounded-full text-xs font-bold border flex items-center gap-1.5 ${getStatusColor(job.readinessStatus)}`}>
      {job.readinessStatus === 'blocking' ? <AlertTriangle className="w-3 h-3" /> :
       job.readinessStatus === 'warning' ? <AlertCircle className="w-3 h-3" /> :
       <CheckCircle2 className="w-3 h-3" />}
      {getStatusLabel(job.readinessStatus)}
    </div>
  );

  return (
    <Card className="h-full flex flex-col">
      <div className="p-6 border-b border-slate-100 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-slate-900">{job.name}</h3>
            {statusBadge}
          </div>
          <p className="text-sm text-slate-500 font-medium">
            GC: <span className="text-slate-900">{job.gcName}</span> • Contract: <span className="text-slate-900 font-mono">${(job.contractSum).toLocaleString()}</span>
          </p>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
          View Details <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
      
      <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Next Due</p>
          <p className="text-lg font-bold text-slate-900">
            {job.nextPayAppDue ? new Date(job.nextPayAppDue).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'N/A'}
          </p>
          {job.nextPayAppDue && <p className="text-xs text-slate-500 mt-0.5">Upcoming</p>}
        </div>
        
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Last Paid</p>
          <p className="text-lg font-bold text-slate-900">
             {job.lastPayAppAmount > 0 ? `$${(job.lastPayAppAmount / 1000).toFixed(0)}k` : '-'}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            {job.lastPayAppDate !== '-' ? `Paid ${new Date(job.lastPayAppDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}` : 'No payments yet'}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Billed to Date</p>
          <p className="text-lg font-bold text-slate-900">${(job.billedToDate).toLocaleString()}</p>
          <p className="text-xs text-slate-500 mt-0.5">
            {((job.billedToDate / job.contractSum) * 100).toFixed(1)}% of contract
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Issues</p>
          <p className="text-lg font-bold text-slate-900 flex items-center gap-2">
            {job.blockingIssuesCount + job.outstandingIssuesCount} Items
            {job.blockingIssuesCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            )}
          </p>
          <button className="text-xs text-blue-600 hover:underline mt-0.5 flex items-center">
            View List <ArrowUpRight className="w-3 h-3 ml-0.5" />
          </button>
        </div>
      </div>

      <div className="px-6 pb-6 mt-auto">
        <div className="flex justify-between text-xs font-medium text-slate-500 mb-2">
          <span>Contract Progress</span>
          <span>{job.completionPercentage}%</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 rounded-full transition-all duration-1000 ease-out" 
            style={{ width: `${job.completionPercentage}%` }}
          />
        </div>
      </div>
    </Card>
  );
};