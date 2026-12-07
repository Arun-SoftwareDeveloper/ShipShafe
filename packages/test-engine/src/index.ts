import type { RepoAnalysisReport } from '@shipshape/repo-analyzer';
import type { TestSuiteType } from '@shipshape/shared-types';
import { isSafeTargetUrl } from '@shipshape/validation';

export interface GeneratedTestCase {
  id: string;
  feature: string;
  description: string;
  priority: 'P0' | 'P1' | 'P2';
  testType: TestSuiteType;
  steps: string[];
  expectedResult: string;
}

export function generateTestStrategy(report: RepoAnalysisReport): GeneratedTestCase[] {
  const cases: GeneratedTestCase[] = [];
  let seq = 1;
  const nextId = () => `TC-${String(seq++).padStart(3, '0')}`;

  for (const route of report.apiRoutes.slice(0, 10)) {
    cases.push({
      id: nextId(),
      feature: `API ${route.method} ${route.path}`,
      description: `Verify ${route.method} ${route.path} contract, auth guard, and status codes`,
      priority: 'P0',
      testType: 'api',
      steps: [
        `Send unauthenticated ${route.method} request to ${route.path}`,
        `Send valid authenticated request with Zod-compliant payload`,
      ],
      expectedResult: 'Protected endpoints return 401 unauthenticated and 2xx on valid payload.',
    });
  }

  for (const model of report.databaseModels.slice(0, 6)) {
    cases.push({
      id: nextId(),
      feature: `Database Model: ${model.name}`,
      description: `Validate schema constraints and unique indexes for ${model.name}`,
      priority: 'P1',
      testType: 'database',
      steps: [
        `Attempt insert with missing required fields for ${model.name}`,
        `Verify duplicate unique key handling returns 409`,
      ],
      expectedResult: 'Schema rejects invalid records and enforces unique constraints.',
    });
  }

  if (report.frameworks.includes('Next.js') || report.frameworks.includes('React')) {
    cases.push({
      id: nextId(),
      feature: 'Frontend Accessibility & Navigation',
      description: 'Verify WCAG 2.2 AA semantics, keyboard navigation, and form labels',
      priority: 'P0',
      testType: 'accessibility',
      steps: ['Navigate primary routes via Tab/Enter', 'Run axe-core automated scan'],
      expectedResult: 'Zero critical WCAG 2.2 AA violations.',
    });
  }

  return cases;
}

export interface ApiProbeResult {
  url: string;
  method: string;
  status: number;
  ok: boolean;
  latencyMs: number;
  securityHeaders: {
    xContentTypeOptions: string | null;
    xFrameOptions: string | null;
    strictTransportSecurity: string | null;
  };
}

export async function runSafeApiProbe(
  url: string,
  method: 'GET' | 'HEAD',
  allowLocalTargets: boolean,
  fetchImpl: typeof fetch = fetch
): Promise<ApiProbeResult> {
  if (!isSafeTargetUrl(url, allowLocalTargets)) {
    throw new Error('Target URL blocked by SSRF security policy');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  const start = Date.now();

  try {
    const res = await fetchImpl(url, { method, signal: controller.signal });
    return {
      url,
      method,
      status: res.status,
      ok: res.ok,
      latencyMs: Date.now() - start,
      securityHeaders: {
        xContentTypeOptions: res.headers.get('x-content-type-options'),
        xFrameOptions: res.headers.get('x-frame-options'),
        strictTransportSecurity: res.headers.get('strict-transport-security'),
      },
    };
  } finally {
    clearTimeout(timer);
  }
}
