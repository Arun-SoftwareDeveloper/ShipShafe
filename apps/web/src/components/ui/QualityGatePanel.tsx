'use client';

import { ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react';
import type { ReleaseVerdict, DataOrigin } from '@shipshape/shared-types';
import { OriginBadge, TestStatusBadge, type TestStatus } from './StatusAndOrigin';

export interface GateCheck {
  name: string;
  status: TestStatus;
  detail: string;
}

export function QualityGatePanel({
  verdict,
  origin,
  checks,
  onRequestOverride,
}: {
  verdict: ReleaseVerdict;
  origin: DataOrigin;
  checks: GateCheck[];
  onRequestOverride?: () => void;
}) {
  const verdictMeta =
    verdict === 'Pass'
      ? {
          Icon: ShieldCheck,
          border: 'border-emerald-500/40 bg-emerald-500/8',
          text: 'text-emerald-400',
        }
      : verdict === 'Pass with Warnings'
      ? {
          Icon: AlertTriangle,
          border: 'border-amber-500/40 bg-amber-500/8',
          text: 'text-amber-300',
        }
      : {
          Icon: ShieldAlert,
          border: 'border-rose-500/40 bg-rose-500/8',
          text: 'text-rose-400',
        };

  const Icon = verdictMeta.Icon;

  return (
    <section className={`rounded-xl border p-5 space-y-4 ${verdictMeta.border}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Icon className={`h-6 w-6 ${verdictMeta.text}`} aria-hidden="true" />
          <div>
            <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
              Release Quality Gate
            </div>
            <div className={`text-xl font-bold ${verdictMeta.text}`}>{verdict}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <OriginBadge origin={origin} />
          {verdict === 'Blocked' && onRequestOverride && (
            <button
              type="button"
              onClick={onRequestOverride}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-rose-500/40 text-rose-300 hover:bg-rose-500/15 transition"
            >
              Record Exception
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {checks.map((chk) => (
          <div
            key={chk.name}
            className="ss-panel rounded-lg p-3 flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold">{chk.name}</span>
              <TestStatusBadge status={chk.status} />
            </div>
            <p className="text-xs text-slate-400">{chk.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
