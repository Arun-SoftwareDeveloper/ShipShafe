'use client';

import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { QualityGatePanel } from '@/components/ui/QualityGatePanel';
import { ApprovalDialog } from '@/components/ui/ApprovalDialog';

export default function ReleasesPage() {
  const [overrideOpen, setOverrideOpen] = useState(false);
  const [auditNote, setAuditNote] = useState<string | null>(null);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <ShieldCheck className="h-6 w-6 text-emerald-400" aria-hidden="true" />
          Release Quality Gate
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Consolidated release readiness combining automated tests, accessibility, security,
          performance, and deployment health.
        </p>
      </header>

      <QualityGatePanel
        verdict="Blocked"
        origin="simulated"
        onRequestOverride={() => setOverrideOpen(true)}
        checks={[
          { name: 'Unit & API Tests', status: 'passed', detail: '11/11 Foundation tests passing' },
          { name: 'E2E Checkout Fixture', status: 'failed', detail: '1 simulated regression blocking release' },
          { name: 'Accessibility (WCAG 2.2)', status: 'warning', detail: 'Missing label in demo fixture' },
          { name: 'Security Scan', status: 'passed', detail: 'No unredacted secrets or SSRF issues' },
          { name: 'Docker & CI Build', status: 'passed', detail: '7 workspaces built cleanly' },
          { name: 'Staging Health', status: 'pending', detail: 'Pending E2E fix verification' },
        ]}
      />

      {auditNote && (
        <div className="p-3 rounded-lg border border-amber-500/30 bg-amber-500/10 text-xs text-amber-300">
          {auditNote}
        </div>
      )}

      <ApprovalDialog
        open={overrideOpen}
        title="Record Release Gate Exception"
        description="Recording an exception logs an immutable audit entry and requires an authorized Owner/Admin reviewer. Failed tests remain visible and are never hidden."
        actionLabel="Log Exception"
        onCancel={() => setOverrideOpen(false)}
        onConfirm={() => {
          setOverrideOpen(false);
          setAuditNote('Exception draft recorded in UI (immutable server audit logging wired in Sprint 10).');
        }}
      />
    </div>
  );
}
