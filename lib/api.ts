import { DashboardStats, DashboardActions, ActivityLog, Job } from '../types';
import { MOCK_STATS, MOCK_ACTIONS, MOCK_ACTIVITY, MOCK_JOBS } from '../constants';

// Simulator for network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  dashboard: {
    getStats: async (projectId?: string): Promise<DashboardStats> => {
      await delay(300);
      return MOCK_STATS;
    },

    getActions: async (projectId?: string): Promise<DashboardActions> => {
      await delay(400);
      // In a real app, filter actions by projectId if provided
      if (projectId) {
        return {
          blockingIssues: MOCK_ACTIONS.blockingIssues.filter(a => a.projectId === projectId),
          nextActions: MOCK_ACTIONS.nextActions.filter(a => a.projectId === projectId)
        };
      }
      return MOCK_ACTIONS;
    },

    getActivity: async (projectId?: string, limit: number = 10): Promise<ActivityLog[]> => {
      await delay(300);
      let activity = [...MOCK_ACTIVITY];
      if (projectId) {
        activity = activity.filter(a => a.projectId === projectId);
      }
      return activity.slice(0, limit);
    }
  },

  jobs: {
    list: async (status: string = 'ACTIVE'): Promise<Job[]> => {
      await delay(200);
      // Mock filter
      if (status === 'ACTIVE') {
        return MOCK_JOBS.filter(j => j.status === 'ACTIVE');
      }
      return MOCK_JOBS;
    },
    
    get: async (id: string): Promise<Job | undefined> => {
      await delay(200);
      return MOCK_JOBS.find(j => j.id === id);
    },

    uploadTemplate: async (projectId: string, file: File): Promise<void> => {
      await delay(1500);
      console.log(`Uploaded template ${file.name} to project ${projectId}`);
      return;
    }
  }
};