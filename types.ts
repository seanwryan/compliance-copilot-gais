// Data Models (Section 7)

export interface Job {
  id: string;
  userId: string;
  name: string;
  gcName: string;
  contractSum: number;
  status: 'DRAFT' | 'ACTIVE' | 'COMPLETED' | 'DELETED';
  
  // Compliance
  complianceRulebook?: {
    id: string;
    rules: string[];
  };
  coi?: {
    status: 'valid' | 'expired' | 'missing';
    expirationDate?: string;
  };
  customTemplates?: {
    lienWaiver?: string;
  };
  
  // Billing
  nextPayAppDue?: string; // ISO date
  
  // Documents
  sourceDocuments?: {
    contract?: string;
    sov?: string;
  };
  
  // Timestamps
  createdAt: string;
  updatedAt: string;

  // Frontend Helpers / API Response Extras
  completionPercentage: number;
  billedToDate: number;
  lastPayAppAmount: number;
  lastPayAppDate: string;
  readinessStatus: 'ready' | 'warning' | 'blocking';
  blockingIssuesCount: number;
  outstandingIssuesCount: number;
}

export interface PayApplication {
  id: string;
  jobId: string;
  applicationNumber: number;
  periodFrom: string;
  periodTo: string;
  status: 'draft' | 'submitted' | 'approved' | 'paid';
  totalCompleted: number;
  currentPaymentDue: number;
  payment?: {
    date?: string;
    amount?: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  projectId: string; // Keeping projectId for compatibility with API, though Job uses id
  projectName?: string; // Helper for UI
  type: 'payAppPaid' | 'payAppGenerated' | 'contractUploaded' | 'complianceCheck' | 'documentSubmitted';
  description: string;
  timestamp: string; // ISO date
  metadata?: {
    amount?: number;
    payAppNumber?: number;
  };
}

// API Responses (Section 6)

export interface DashboardStats {
  totalBilled: number;
  totalBilledChange: number; // percentage
  payAppsCount: number;
  averageDaysToPay: number;
  period: {
    start: string;
    end: string;
  };
}

export interface ActionItem {
  id: string;
  issueType?: 'coi' | 'lienWaiverTemplate' | 'payAppDraft' | 'compliance';
  actionType?: 'startPayApp' | 'uploadCoi' | 'reviewContract';
  title: string;
  projectId: string;
  projectName: string;
  description: string;
  priority?: 'blocking' | 'warning'; // for blockingIssues
  deadline?: string; // for nextActions
  actionUrl: string;
}

export type ComplianceIssue = ActionItem;

export interface DashboardActions {
  blockingIssues: ActionItem[];
  nextActions: ActionItem[];
}

export enum CopilotState {
  IDLE = 'IDLE',
  THINKING = 'THINKING',
  RESPONDING = 'RESPONDING',
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}