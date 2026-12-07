'use client';

import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Loader2,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import type { DataOrigin } from '@shipshape/shared-types';

export type TestStatus = 'passed' | 'failed' | 'warning' | 'blocked' | 'running' | 'pending';

const STATUS_CONFIG: Record<
  TestStatus,
  { label: string; classes: string; Icon: typeof CheckCircle2; spin?: boolean }
> = {
  passed: {
    label: 'Passed',
    classes: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/30',
    Icon: CheckCircle2,
  },
  failed: {
    label: 'Failed',
    classes: 'bg-rose-500/12 text-rose-400 border-rose-500/30',
    Icon: XCircle,
  },
  warning: {
    label: 'Warning',
    classes: 'bg-amber-500/12 text-amber-400 border-amber-500/30',
    Icon: AlertTriangle,
  },
  blocked: {
    label: 'Blocked',
    classes: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
    Icon: ShieldAlert,
  },
  running: {
    label: 'Running',
    classes: 'bg-sky-500/12 text-sky-400 border-sky-500/30',
    Icon: Loader2,
    spin: true,
  },
  pending: {
    label: 'Pending',
    classes: 'bg-slate-500/12 text-slate-400 border-slate-500/30',
    Icon: Clock,
  },
};

export function TestStatusBadge({
  status,
  labelOverride,
}: {
  status: TestStatus;
  labelOverride?: string;
}) {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.Icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${cfg.classes}`}
    >
      <Icon
        className={`h-3.5 w-3.5 shrink-0 ${cfg.spin ? 'motion-safe:animate-spin' : ''}`}
        aria-hidden="true"
      />
      <span>{labelOverride ?? cfg.label}</span>
    </span>
  );
}

const ORIGIN_CONFIG: Record<DataOrigin, { label: string; classes: string }> = {
  measured: {
    label: 'Measured',
    classes: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
  },
  simulated: {
    label: 'Demo Fixture (Simulated)',
    classes: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
  },
  estimated: {
    label: 'Analytical Estimate',
    classes: 'bg-sky-500/10 text-sky-300 border-sky-500/25',
  },
};

export function OriginBadge({ origin }: { origin: DataOrigin }) {
  const cfg = ORIGIN_CONFIG[origin];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${cfg.classes}`}
    >
      {cfg.label}
    </span>
  );
}
