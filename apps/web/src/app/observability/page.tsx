'use client';

import { Activity } from 'lucide-react';
import { OriginBadge, TestStatusBadge } from '@/components/ui/StatusAndOrigin';
import { CodeLogViewer } from '@/components/ui/CodeLogViewer';

export default function ObservabilityPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Activity className="h-5 w-5 text-sky-400" aria-hidden="true" />
          <h1 className="text-2xl font-bold">Observability & Incident Center</h1>
          <OriginBadge origin="simulated" />
        </div>
        <p className="text-sm text-slate-400">
          Structured logs, distributed traces, service health, and incident timelines (OpenTelemetry integration in Sprint 8).
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="ss-panel rounded-xl p-4 space-y-2">
          <div className="text-xs text-slate-400">apps/api</div>
          <TestStatusBadge status="passed" labelOverride="Healthy" />
        </div>
        <div className="ss-panel rounded-xl p-4 space-y-2">
          <div className="text-xs text-slate-400">apps/worker</div>
          <TestStatusBadge status="pending" labelOverride="Standby" />
        </div>
        <div className="ss-panel rounded-xl p-4 space-y-2">
          <div className="text-xs text-slate-400">OpenTelemetry Collector</div>
          <TestStatusBadge status="pending" labelOverride="Sprint 8" />
        </div>
      </div>

      <CodeLogViewer
        title="Sample Structured Log Stream (Redacted)"
        defaultExpanded
        content={`{"level":"info","service":"shipshape-api","event":"health_check","status":200,"latencyMs":3}\n{"level":"warn","service":"demo-worker","event":"queue_backlog","depth":42}`}
      />
    </div>
  );
}
