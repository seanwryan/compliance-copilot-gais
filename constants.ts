import { Job, ActivityLog, DashboardStats, DashboardActions } from './types';

export const MOCK_JOBS: Job[] = [
  {
    id: 'P-101',
    userId: 'U-1',
    name: 'Skyline Lofts - Phase 2',
    gcName: 'Turner Construction',
    contractSum: 1250000,
    status: 'ACTIVE',
    nextPayAppDue: '2023-11-20',
    readinessStatus: 'ready',
    completionPercentage: 45,
    billedToDate: 562500,
    lastPayAppAmount: 125000,
    lastPayAppDate: '2023-10-20',
    blockingIssuesCount: 0,
    outstandingIssuesCount: 1,
    createdAt: '2023-01-15T00:00:00Z',
    updatedAt: '2023-11-01T00:00:00Z',
  },
  {
    id: 'P-102',
    userId: 'U-1',
    name: 'City Center Renovation',
    gcName: 'DPR Construction',
    contractSum: 850000,
    status: 'ACTIVE',
    nextPayAppDue: '2023-11-25',
    readinessStatus: 'blocking',
    completionPercentage: 12,
    billedToDate: 102000,
    lastPayAppAmount: 45000,
    lastPayAppDate: '2023-10-25',
    blockingIssuesCount: 2,
    outstandingIssuesCount: 3,
    createdAt: '2023-06-10T00:00:00Z',
    updatedAt: '2023-11-10T00:00:00Z',
  },
  {
    id: 'P-103',
    userId: 'U-1',
    name: 'Westside Medical Center',
    gcName: 'Skanska',
    contractSum: 2400000,
    status: 'DRAFT',
    nextPayAppDue: '2023-12-01',
    readinessStatus: 'warning',
    completionPercentage: 0,
    billedToDate: 0,
    lastPayAppAmount: 0,
    lastPayAppDate: '-',
    blockingIssuesCount: 0,
    outstandingIssuesCount: 1,
    createdAt: '2023-10-20T00:00:00Z',
    updatedAt: '2023-11-05T00:00:00Z',
  },
];

export const MOCK_ACTIVITY: ActivityLog[] = [
  {
    id: 'A-1',
    userId: 'U-1',
    projectId: 'P-101',
    projectName: 'Skyline Lofts',
    type: 'payAppPaid',
    description: 'Pay App #2 marked as PAID',
    timestamp: '2023-12-01T10:00:00Z',
    metadata: { amount: 120000 }
  },
  {
    id: 'A-2',
    userId: 'system',
    projectId: 'P-101',
    projectName: 'Skyline Lofts',
    type: 'payAppGenerated',
    description: 'Pay App #2 Packet generated',
    timestamp: '2023-11-25T14:30:00Z',
  },
  {
    id: 'A-3',
    userId: 'system',
    projectId: 'P-102',
    projectName: 'City Center',
    type: 'complianceCheck',
    description: 'Flagged expired COI',
    timestamp: '2023-11-24T09:15:00Z',
  },
  {
    id: 'A-4',
    userId: 'U-1',
    projectId: 'P-103',
    projectName: 'Westside Medical',
    type: 'documentSubmitted',
    description: 'Uploaded initial Schedule of Values',
    timestamp: '2023-11-03T16:45:00Z',
  },
];

export const MOCK_STATS: DashboardStats = {
  totalBilled: 185000,
  totalBilledChange: 12,
  payAppsCount: 3,
  averageDaysToPay: 29,
  period: {
    start: '2023-11-01',
    end: '2023-11-30'
  }
};

export const MOCK_ACTIONS: DashboardActions = {
  blockingIssues: [
    {
      id: 'I-1',
      issueType: 'coi',
      title: 'COI Missing Umbrella',
      projectId: 'P-102',
      projectName: 'City Center Renovation',
      description: 'The uploaded COI does not meet the umbrella coverage requirement of $5M.',
      priority: 'blocking',
      actionUrl: '/jobs/P-102?tab=compliance'
    },
    {
      id: 'I-2',
      issueType: 'compliance',
      title: 'Lien Waiver Mismatch',
      projectId: 'P-102',
      projectName: 'City Center Renovation',
      description: 'Signature on lien waiver does not match authorized signer.',
      priority: 'warning',
      actionUrl: '/jobs/P-102?tab=compliance'
    }
  ],
  nextActions: [
    {
      id: 'N-1',
      actionType: 'startPayApp',
      title: 'Start Pay App #3',
      projectId: 'P-101',
      projectName: 'Skyline Lofts',
      description: 'Billing window opens in 2 days.',
      deadline: '2023-11-20',
      actionUrl: '/jobs/P-101/pay-apps/new'
    }
  ]
};
