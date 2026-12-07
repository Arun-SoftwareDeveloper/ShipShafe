'use client';

import type { DataOrigin } from '@shipshape/shared-types';
import { OriginBadge } from './StatusAndOrigin';

export interface LatencyPoint {
  label: string;
  p50: number;
  p95: number;
  p99: number;
}

export function PerformanceChart({
  title,
  origin,
  points,
}: {
  title: string;
  origin: DataOrigin;
  points: LatencyPoint[];
}) {
  const maxVal = Math.max(...points.map((p) => p.p99), 100);

  return (
    <div className="ss-panel rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">{title}</h3>
        <OriginBadge origin={origin} />
      </div>

      <div className="space-y-2.5" role="img" aria-label={`${title} latency breakdown`}>
        {points.map((pt) => (
          <div key={pt.label} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium">{pt.label}</span>
              <span className="text-slate-400 font-mono tabular-nums">
                p50 {pt.p50}ms • p95 {pt.p95}ms • p99 {pt.p99}ms
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-800/70 overflow-hidden flex">
              <div
                className="h-full bg-emerald-500"
                style={{ width: `${Math.min(100, (pt.p50 / maxVal) * 100)}%` }}
              />
              <div
                className="h-full bg-sky-400"
                style={{ width: `${Math.min(100, ((pt.p95 - pt.p50) / maxVal) * 100)}%` }}
              />
              <div
                className="h-full bg-amber-400"
                style={{ width: `${Math.min(100, ((pt.p99 - pt.p95) / maxVal) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
