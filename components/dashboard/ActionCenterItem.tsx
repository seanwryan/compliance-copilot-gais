import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Button } from '../ui/Button';

interface ActionCenterItemProps {
  type: 'issue' | 'action';
  priority: 'blocking' | 'warning' | 'info';
  title: string;
  projectName: string;
  description: string;
  icon: LucideIcon;
  deadline?: string;
  onFix: () => void;
}

export const ActionCenterItem: React.FC<ActionCenterItemProps> = ({
  type,
  priority,
  title,
  projectName,
  description,
  icon: Icon,
  deadline,
  onFix
}) => {
  const getStyles = () => {
    switch (priority) {
      case 'blocking':
        return {
          border: 'border-l-4 border-l-red-500 border-t-slate-200 border-r-slate-200 border-b-slate-200',
          iconColor: 'text-red-500',
          badgeClass: 'text-red-600 bg-red-50',
          btnVariant: 'danger' as const
        };
      case 'warning':
        return {
          border: 'border-l-4 border-l-amber-500 border-t-slate-200 border-r-slate-200 border-b-slate-200',
          iconColor: 'text-amber-500',
          badgeClass: 'text-amber-600 bg-amber-50',
          btnVariant: 'outline' as const
        };
      default: // info
        return {
          border: 'border-l-4 border-l-blue-500 border-t-slate-200 border-r-slate-200 border-b-slate-200',
          iconColor: 'text-blue-500',
          badgeClass: 'text-blue-600 bg-blue-50',
          btnVariant: 'outline' as const
        };
    }
  };

  const styles = getStyles();

  return (
    <div className={`group relative border rounded-lg p-3 transition-all hover:shadow-md bg-white ${styles.border}`}>
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Icon className={`w-4 h-4 ${styles.iconColor}`} />
            <span className="text-sm font-semibold text-slate-900">{title}</span>
          </div>
          {deadline ? (
            <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
              Due {new Date(deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </span>
          ) : priority === 'blocking' ? (
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${styles.badgeClass}`}>
              BLOCKING
            </span>
          ) : null}
        </div>

        <div>
          <p className="text-xs font-medium text-slate-900 mb-0.5">{projectName}</p>
          <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{description}</p>
        </div>

        <Button 
          variant={styles.btnVariant}
          size="sm"
          className={`w-full h-8 text-xs mt-1 ${priority !== 'blocking' ? 'text-blue-600 border-blue-200 hover:bg-blue-50' : ''}`}
          onClick={onFix}
        >
          {type === 'issue' ? 'Fix Issue' : 'Take Action'}
        </Button>
      </div>
    </div>
  );
};