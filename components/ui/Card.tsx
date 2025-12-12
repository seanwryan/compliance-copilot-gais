import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', noPadding = false }) => {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden ${className}`}>
      <div className={noPadding ? '' : 'p-6'}>
        {children}
      </div>
    </div>
  );
};

export const CardHeader: React.FC<{ title: string; action?: React.ReactNode; className?: string }> = ({ title, action, className = '' }) => (
  <div className={`flex items-center justify-between mb-4 ${className}`}>
    <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
    {action && <div>{action}</div>}
  </div>
);