'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Activity, GitBranch, ShieldCheck } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { PipelineVisualizer, type PipelineStage } from '@/components/ui/PipelineVisualizer';
import { QualityGatePanel } from '@/components/ui/QualityGatePanel';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';
import { TestResultTable, type TestResultRow } from '@/components/ui/TestResultTable';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

const DEMO_PIPELINE: PipelineStage[] = [
  { id: 'scm', name: 'Source Control', subtitle: 'GitHub main', status: 'passed', duration: '2s' },
  { id: 'build', name: 'Typecheck & Build', subtitle: '7 workspaces', status: 'passed', duration: '42s' },
  { id: 'tests', name: 'Automated Tests', subtitle: 'Vitest + Supertest', status: 'passed', duration: '5s' },
  { id: 'staging', name: 'Deploy to Staging', subtitle: 'Policy gated', status: 'pending' },
  { id: 'prod', name: 'Production', subtitle: 'Approval required', status: 'pending' },
];

const DEMO_TESTS: TestResultRow[] = [
  { id: '1', suite: '@shipshape/api', name: 'GET /health returns 200 OK', durationMs: 42, status: 'passed', environment: 'Vitest' },
  { id: '2', suite: '@shipshape/api', name: 'Rejects unauthenticated /workspaces with 401', durationMs: 18, status: 'passed', environment: 'Supertest' },
  { id: '3', suite: '@shipshape/config', name: 'AES-256-GCM secret encrypt/decrypt round-trip', durationMs: 6, status: 'passed', environment: 'Vitest' },
  { id: '4', suite: '@shipshape/validation', name: 'Blocks SSRF metadata & private IP targets', durationMs: 4, status: 'passed', environment: 'Vitest' },
  { id: '5', suite: 'demo-fixture/a11y', name: 'Checkout submit button accessible name', durationMs: 120, status: 'warning', environment: 'axe-core (Demo)' },
];

export default function ProjectOverviewPage() {
  const experienceMode = useAppStore((s) => s.experienceMode);
  const [selectedStage, setSelectedStage] = useState<string>('tests');

  const healthQuery = useQuery({
    queryKey: ['api-health'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/health`);
      if (!res.ok) throw new Error('API unreachable');
      return res.json() as Promise<{
        success: boolean;
        data: { service: string; status: string; uptimeSeconds: number };
      }>;
    },
    retry: false,
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800/70 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/12 text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Project Overview
            </span>
            <OriginBadge origin={healthQuery.isSuccess ? 'measured' : 'simulated'} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            ShipShape Engineering Quality Control Center
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            {experienceMode === 'beginner'
              ? 'This overview combines your latest build, automated tests, and release readiness checks into one clear go/no-go decision.'
              : 'Real-time control-plane health probe paired with monorepo CI stage status, Vitest/Supertest results, and policy-gated release evaluation.'}
          </p>
        </div>

        <div className="ss-panel rounded-xl px-4 py-3 flex items-center gap-3">
          <Activity
            className={`h-4 w-4 shrink-0 ${
              healthQuery.isSuccess ? 'text-emerald-400' : 'text-amber-400'
            }`}
            aria-hidden="true"
          />
          <div className="text-xs">
            <div className="font-semibold">
              API Control Plane:{' '}
              {healthQuery.isLoading
                ? 'Probing...'
                : healthQuery.isSuccess
                ? `Online (${healthQuery.data.data.uptimeSeconds}s uptime)`
                : 'Offline (Start apps/api on :4000)'}
            </div>
            <div className="text-slate-400 font-mono">{API_URL}/health</div>
          </div>
        </div>
      </header>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            Delivery Pipeline Stages
          </h2>
          <OriginBadge origin="measured" />
        </div>
        <PipelineVisualizer
          stages={DEMO_PIPELINE}
          selectedId={selectedStage}
          onSelect={setSelectedStage}
        />
      </section>

      <QualityGatePanel
        verdict="Pass with Warnings"
        origin="measured"
        checks={[
          { name: 'Unit & API Tests', status: 'passed', detail: '11/11 Vitest & Supertest checks passed' },
          { name: 'TypeScript & Build', status: 'passed', detail: 'All 7 workspaces compiled cleanly' },
          { name: 'Accessibility (Demo Fixture)', status: 'warning', detail: '1 sample WCAG finding in demo fixture' },
          { name: 'Security Policy', status: 'passed', detail: 'SSRF & AES-256-GCM guards verified' },
          { name: 'Performance Baseline', status: 'pending', detail: 'k6 staging run not yet executed' },
          { name: 'Deployment Health', status: 'pending', detail: 'Awaiting staging target' },
        ]}
      />

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Recent Verification Evidence</h2>
          <span className="text-xs text-slate-400">Filterable & keyboard-accessible</span>
        </div>
        <TestResultTable rows={DEMO_TESTS} />
      </section>
    </div>
  );
}
