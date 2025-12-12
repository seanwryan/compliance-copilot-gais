import React, { useEffect, useState } from 'react';
import { TrendingUp, Lightbulb, ExternalLink, ChevronRight, Loader2 } from 'lucide-react';
import { Card } from './ui/Card';
import { Job } from '../types';
import { api } from '../lib/api';

export const RightRail: React.FC = () => {
  const [activeJobs, setActiveJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const jobs = await api.jobs.list('ACTIVE');
        setActiveJobs(jobs);
      } catch (e) {
        console.error("Failed to load right rail jobs");
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <aside className="hidden xl:block fixed top-16 bottom-0 right-0 w-80 bg-white/80 backdrop-blur-md border-l border-slate-200 overflow-y-auto p-6 space-y-6">
      
      {/* Readiness Monitor */}
      <Card noPadding className="bg-white border-blue-100 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
            <div className="p-1.5 bg-white rounded-md border border-slate-200 shadow-sm">
                <TrendingUp className="w-4 h-4 text-slate-900" />
            </div>
            <h3 className="font-semibold text-slate-900 text-sm">Readiness Monitor</h3>
        </div>
        
        {loading ? (
           <div className="p-8 flex justify-center">
             <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
           </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {activeJobs.map(job => (
              <div key={job.id} className="p-4 flex items-center justify-between group hover:bg-slate-50 transition-colors cursor-pointer">
                  <div>
                    <p className="text-sm font-medium text-slate-900 mb-0.5">{job.name}</p>
                    <p className="text-xs text-slate-500">
                      {job.nextPayAppDue ? `Due ${new Date(job.nextPayAppDue).toLocaleDateString(undefined, {month:'short', day:'numeric'})}` : 'No deadline'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {job.readinessStatus === 'blocking' ? (
                        <div className="w-3 h-3 rounded-full bg-red-500 shadow-sm ring-2 ring-white"></div>
                    ) : job.readinessStatus === 'warning' ? (
                        <div className="w-3 h-3 rounded-full bg-amber-500 shadow-sm ring-2 ring-white"></div>
                    ) : (
                        <div className="w-3 h-3 rounded-full bg-green-500 shadow-sm ring-2 ring-white"></div>
                    )}
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500" />
                  </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Pro Tip */}
      <div className="bg-amber-50 rounded-xl p-5 border border-amber-100 relative shadow-sm">
        <div className="absolute -top-3 -right-3 bg-white p-1.5 rounded-full shadow-sm border border-amber-100">
           <Lightbulb className="w-5 h-5 text-amber-500 fill-amber-500" />
        </div>
        <h4 className="font-bold text-amber-900 mb-2 text-sm">Pro Tip: G702 Forms</h4>
        <p className="text-xs text-amber-800 leading-relaxed mb-3">
          Most GCs require your G702 to be notarized. Don't forget to sign before scanning!
        </p>
        <button className="text-xs font-bold text-amber-700 flex items-center gap-1 hover:underline">
          Read Guide <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </aside>
  );
};