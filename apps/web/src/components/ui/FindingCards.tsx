'use client';

import type { Severity } from '@shipshape/shared-types';
import { Accessibility, ShieldAlert } from 'lucide-react';

const SEVERITY_BADGE: Record<Severity, string> = {
  critical: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
  high: 'bg-orange-500/15 text-orange-300 border-orange-500/35',
  medium: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  low: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  info: 'bg-slate-500/15 text-slate-300 border-slate-500/35',
};

export function AccessibilityIssueCard({
  criterion,
  impact,
  selector,
  summary,
  fix,
}: {
  criterion: string;
  impact: Severity;
  selector: string;
  summary: string;
  fix: string;
}) {
  return (
    <div className="ss-panel rounded-xl p-4 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
          <Accessibility className="h-4 w-4" aria-hidden="true" />
          <span>{criterion}</span>
        </div>
        <span className={`px-2 py-0.5 rounded text-[11px] font-medium border ${SEVERITY_BADGE[impact]}`}>
          {impact.toUpperCase()}
        </span>
      </div>
      <p className="text-sm font-medium">{summary}</p>
      <div className="ss-inset px-2.5 py-1.5 rounded text-xs font-mono text-slate-300">
        Selector: {selector}
      </div>
      <p className="text-xs text-emerald-400">Suggested Fix: {fix}</p>
    </div>
  );
}

export function SecurityFindingCard({
  title,
  severity,
  evidence,
  remediation,
}: {
  title: string;
  severity: Severity;
  evidence: string;
  remediation: string;
}) {
  return (
    <div className="ss-panel rounded-xl p-4 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-rose-400">
          <ShieldAlert className="h-4 w-4" aria-hidden="true" />
          <span>{title}</span>
        </div>
        <span className={`px-2 py-0.5 rounded text-[11px] font-medium border ${SEVERITY_BADGE[severity]}`}>
          {severity.toUpperCase()}
        </span>
      </div>
      <div className="ss-inset px-2.5 py-1.5 rounded text-xs font-mono text-slate-300">
        {evidence}
      </div>
      <p className="text-xs text-slate-300">Remediation: {remediation}</p>
    </div>
  );
}
