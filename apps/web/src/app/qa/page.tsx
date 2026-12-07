'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2, Play, RotateCcw } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useToastStore } from '@/store/useToastStore';
import { TestResultTable, type TestResultRow } from '@/components/ui/TestResultTable';
import { CodeLogViewer } from '@/components/ui/CodeLogViewer';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';

const INITIAL_ROWS: TestResultRow[] = [
  { id: '1', suite: 'Unit / Config', name: 'AES-256-GCM encrypt/decrypt', durationMs: 6, status: 'passed', environment: 'Node 20.19' },
  { id: '2', suite: 'Unit / Validation', name: 'SSRF private IP block', durationMs: 4, status: 'passed', environment: 'Node 20.19' },
  { id: '3', suite: 'API / Auth', name: 'POST /auth/register weak password -> 400', durationMs: 45, status: 'passed', environment: 'Supertest' },
  { id: '4', suite: 'E2E / Demo Fixture', name: 'Checkout flow (Simulated failure)', durationMs: 310, status: 'failed', environment: 'Chromium' },
];

export default function QaAutomationPage() {
  const experienceMode = useAppStore((s) => s.experienceMode);
  const pushToast = useToastStore((s) => s.push);
  const [browser, setBrowser] = useState('Chromium');
  const [environment, setEnvironment] = useState('Local Sandbox');
  const [rows, setRows] = useState<TestResultRow[]>(INITIAL_ROWS);
  const [running, setRunning] = useState(false);

  const handleRunSelected = () => {
    setRunning(true);
    pushToast({ variant: 'info', title: 'Running test suite...', description: `Executing in ${browser} (${environment})` });
    setTimeout(() => {
      setRows((prev) => prev.map((r) => ({ ...r, environment: r.suite.includes('E2E') ? browser : r.environment })));
      setRunning(false);
      pushToast({ variant: 'warning', title: 'Suite completed (Simulated)', description: '3 passed, 1 demo fixture failure remains.' });
    }, 600);
  };

  const handleRerunFailed = () => {
    setRunning(true);
    pushToast({ variant: 'info', title: 'Re-running failed cases...', description: 'Verifying failed demo fixture.' });
    setTimeout(() => {
      setRows((prev) =>
        prev.map((r) => (r.status === 'failed' ? { ...r, status: 'passed', name: 'Checkout flow (Simulated re-verify)' } : r))
      );
      setRunning(false);
      pushToast({ variant: 'success', title: 'Failed tests re-verified (Simulated)', description: 'All 4 checks now pass.' });
    }, 600);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800/70 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <h1 className="text-2xl font-bold">QA Automation Center</h1>
            <OriginBadge origin="measured" />
          </div>
          <p className="text-sm text-slate-400">
            {experienceMode === 'beginner'
              ? 'Run unit, API, and browser tests safely in isolated workers and inspect any failures.'
              : 'BullMQ-backed Vitest, Supertest, and Playwright runners with browser/environment matrix.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={browser}
            onChange={(e) => setBrowser(e.target.value)}
            aria-label="Target Browser"
            className="ss-inset px-3 py-2 rounded-lg text-xs"
          >
            <option>Chromium</option>
            <option>Firefox</option>
            <option>WebKit</option>
          </select>
          <select
            value={environment}
            onChange={(e) => setEnvironment(e.target.value)}
            aria-label="Target Environment"
            className="ss-inset px-3 py-2 rounded-lg text-xs"
          >
            <option>Local Sandbox</option>
            <option>Staging (Allowlisted)</option>
          </select>
          <button
            type="button"
            disabled={running}
            onClick={handleRunSelected}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
          >
            {running ? <Loader2 className="h-3.5 w-3.5 motion-safe:animate-spin" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
            {running ? 'Running...' : 'Run Selected'}
          </button>
          <button
            type="button"
            disabled={running}
            onClick={handleRerunFailed}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-700 hover:bg-slate-800/40 disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Rerun Failed
          </button>
        </div>
      </header>

      <TestResultTable rows={rows} />

      <CodeLogViewer
        title="Execution Log — @shipshape/api & @shipshape/validation (Vitest)"
        defaultExpanded
        content={`RUN  v3.2.7 C:/ARUN - 2026/NextJS/shipshape/apps/api\n ✓ src/app.test.ts (4 tests) 86ms\n\nRUN  v3.2.7 C:/ARUN - 2026/NextJS/shipshape/packages/config\n ✓ src/index.test.ts (3 tests) 13ms\n\nRUN  v3.2.7 C:/ARUN - 2026/NextJS/shipshape/packages/validation\n ✓ src/index.test.ts (4 tests) 10ms`}
      />
    </div>
  );
}
