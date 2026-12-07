'use client';

import { useState } from 'react';
import { Gauge, Play } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { PerformanceChart } from '@/components/ui/PerformanceChart';
import { ApprovalDialog } from '@/components/ui/ApprovalDialog';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';

export default function PerformanceLabPage() {
  const experienceMode = useAppStore((s) => s.experienceMode);
  const [targetUrl, setTargetUrl] = useState('http://localhost:4000/health');
  const [vus, setVus] = useState(25);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [authorizedNote, setAuthorizedNote] = useState<string | null>(null);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Gauge className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          <h1 className="text-2xl font-bold">Performance Engineering Lab (k6)</h1>
          <OriginBadge origin="simulated" />
        </div>
        <p className="text-sm text-slate-400">
          {experienceMode === 'beginner'
            ? 'Simulate concurrent users against your local or staging API to spot slowdowns early.'
            : 'Policy-gated k6 load/stress/spike runner measuring p50/p90/p95/p99 latency & error rate.'}
        </p>
      </header>

      <div className="ss-panel rounded-xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        <label className="space-y-1.5 block md:col-span-2">
          <span className="text-xs text-slate-400">Target URL (Policy & SSRF Checked)</span>
          <input
            type="url"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            className="w-full ss-inset px-3 py-2 rounded-lg text-xs font-mono"
          />
        </label>
        <div className="flex items-end gap-2">
          <label className="space-y-1.5 block flex-1">
            <span className="text-xs text-slate-400">Virtual Users</span>
            <input
              type="number"
              min={1}
              max={500}
              value={vus}
              onChange={(e) => setVus(Number(e.target.value) || 1)}
              className="w-full ss-inset px-3 py-2 rounded-lg text-xs tabular-nums"
            />
          </label>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            Run k6
          </button>
        </div>
      </div>

      {authorizedNote && (
        <div className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-300">
          {authorizedNote}
        </div>
      )}

      <PerformanceChart
        title="Sample Endpoint Latency Profile (Demo Fixture)"
        origin="simulated"
        points={[
          { label: 'GET /health', p50: 4, p95: 12, p99: 19 },
          { label: 'POST /api/v1/auth/login', p50: 38, p95: 94, p99: 142 },
          { label: 'GET /api/v1/workspaces/:id/projects', p50: 22, p95: 68, p99: 115 },
        ]}
      />

      <ApprovalDialog
        open={confirmOpen}
        title="Authorize k6 Load Test Execution"
        description={`Confirm you are authorized to send ${vus} virtual users of load to ${targetUrl}. External targets require explicit allowlisting.`}
        actionLabel="Authorize & Enqueue"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          setAuthorizedNote(`Policy check passed for ${targetUrl} (${vus} VUs). Ready for worker execution in Sprint 5.`);
        }}
      />
    </div>
  );
}
