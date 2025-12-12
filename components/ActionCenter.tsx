import React from 'react';
import { AlertTriangle, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Card } from './ui/Card';
import { DashboardActions, ActionItem } from '../types';
import { ActionCenterItem } from './dashboard/ActionCenterItem';
import { Skeleton } from './ui/Skeleton';

interface ActionCenterProps {
  actions: DashboardActions;
  onFixIssue: (action: ActionItem) => void;
  isLoading?: boolean;
}

export const ActionCenter: React.FC<ActionCenterProps> = ({ actions, onFixIssue, isLoading = false }) => {
  // Combine blocking and next actions, prioritizing blocking
  const blocking = actions.blockingIssues || [];
  const next = actions.nextActions || [];

  return (
    <Card className="h-full flex flex-col">
      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
        <h3 className="font-bold text-slate-900">🎯 Action Center</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
        {isLoading ? (
          <>
            <div className="border border-slate-200 rounded-lg p-3 bg-white">
                <div className="flex justify-between mb-2">
                   <Skeleton className="h-4 w-32" />
                   <Skeleton className="h-4 w-16" />
                </div>
                <Skeleton className="h-3 w-full mb-1" />
                <Skeleton className="h-3 w-2/3 mb-2" />
                <Skeleton className="h-8 w-full" />
            </div>
            <div className="border border-slate-200 rounded-lg p-3 bg-white">
                <div className="flex justify-between mb-2">
                   <Skeleton className="h-4 w-32" />
                   <Skeleton className="h-4 w-16" />
                </div>
                <Skeleton className="h-3 w-full mb-1" />
                <Skeleton className="h-3 w-2/3 mb-2" />
                <Skeleton className="h-8 w-full" />
            </div>
          </>
        ) : blocking.length === 0 && next.length === 0 ? (
          <div className="text-center py-10 h-full flex flex-col items-center justify-center">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-3">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-slate-900 font-medium">All caught up!</p>
            <p className="text-xs text-slate-500">No compliance issues found.</p>
          </div>
        ) : (
          <>
            {blocking.map((item) => (
              <ActionCenterItem
                key={item.id}
                type="issue"
                priority="blocking"
                title={item.title}
                projectName={item.projectName}
                description={item.description}
                icon={AlertTriangle}
                onFix={() => onFixIssue(item)}
              />
            ))}
            
            {next.map((item) => (
              <ActionCenterItem
                key={item.id}
                type="action"
                priority="info"
                title={item.title}
                projectName={item.projectName}
                description={item.description}
                icon={AlertCircle}
                deadline={item.deadline}
                onFix={() => onFixIssue(item)}
              />
            ))}
          </>
        )}
      </div>
    </Card>
  );
};