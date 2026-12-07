export type WorkspaceRole =
  | 'Owner'
  | 'Admin'
  | 'Developer'
  | 'QA Engineer'
  | 'DevOps Engineer'
  | 'Viewer';

export type ExperienceMode = 'beginner' | 'engineering';

/**
 * Distinguishes real execution telemetry from analytical models or demo fixtures.
 */
export type DataOrigin = 'measured' | 'simulated' | 'estimated';

export type IssueStatus =
  | 'New'
  | 'Open'
  | 'In Progress'
  | 'Ready for Review'
  | 'Fixed'
  | 'Verified'
  | 'Reopened'
  | 'Accepted Risk';

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export type ReleaseVerdict = 'Pass' | 'Pass with Warnings' | 'Blocked';

export type TestSuiteType =
  | 'unit'
  | 'integration'
  | 'api'
  | 'database'
  | 'e2e'
  | 'accessibility'
  | 'visual'
  | 'performance'
  | 'security';

export const QUEUE_NAMES = {
  REPO_ANALYSIS: 'shipshape-repo-analysis',
  QA_EXECUTION: 'shipshape-qa-execution',
  PERFORMANCE_K6: 'shipshape-performance-k6',
  SECURITY_SCAN: 'shipshape-security-scan',
  DEVOPS_ANALYSIS: 'shipshape-devops-analysis',
} as const;

export type QueueName = (typeof QUEUE_NAMES)[keyof typeof QUEUE_NAMES];

export interface ApiErrorPayload {
  code: string;
  message: string;
  details?: unknown;
}

export interface ApiPaginationMeta {
  page: number;
  limit: number;
  total: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: ApiErrorPayload;
  meta?: ApiPaginationMeta;
}

export interface AuthUserDTO {
  id: string;
  email: string;
  name: string;
  experienceMode: ExperienceMode;
  createdAt: string;
}

export interface WorkspaceDTO {
  id: string;
  name: string;
  slug: string;
  role: WorkspaceRole;
}

export interface ProjectDTO {
  id: string;
  workspaceId: string;
  name: string;
  slug: string;
  description?: string;
  repositoryUrl?: string;
  defaultBranch: string;
  createdAt: string;
}

export interface RepoAnalysisJobPayload {
  workspaceId: string;
  projectId: string;
  repositoryId: string;
  repositoryUrl: string;
  branch: string;
  requestedBy: string;
  idempotencyKey: string;
}

export interface QaExecutionJobPayload {
  workspaceId: string;
  projectId: string;
  executionId: string;
  suiteType: TestSuiteType;
  targetUrl?: string;
  requestedBy: string;
  idempotencyKey: string;
}
