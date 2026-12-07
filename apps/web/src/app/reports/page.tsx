'use client';

import { FileCheck2 } from 'lucide-react';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';

export default function ReportsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <FileCheck2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          <h1 className="text-2xl font-bold">Engineering Reports</h1>
          <OriginBadge origin="measured" />
        </div>
        <p className="text-sm text-slate-400">
          Audit-ready QA, accessibility, security, and release readiness summaries.
        </p>
      </header>

      <div className="ss-panel rounded-xl p-5 space-y-2">
        <div className="text-sm font-semibold">Sprint 1 Foundation Verification Report</div>
        <p className="text-xs text-slate-400">
          11/11 unit & API integration tests passing across @shipshape/api, @shipshape/config, and @shipshape/validation.
          Full TypeScript typecheck and Next.js production build verified.
        </p>
      </div>
    </div>
  );
}
