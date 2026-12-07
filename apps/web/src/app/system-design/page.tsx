'use client';

import { useState } from 'react';
import { Boxes, Info } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function SystemDesignPage() {
  const experienceMode = useAppStore((s) => s.experienceMode);
  const [dailyActiveUsers, setDailyActiveUsers] = useState(50000);
  const [requestsPerUser, setRequestsPerUser] = useState(20);
  const [cacheHitRate, setCacheHitRate] = useState(80);

  const totalDailyRequests = dailyActiveUsers * requestsPerUser;
  const avgRps = Math.round(totalDailyRequests / 86400);
  const peakRps = avgRps * 3;
  const dbReadRps = Math.round(peakRps * (1 - cacheHitRate / 100));

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="border-b border-slate-800/70 pb-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2.5">
            <Boxes className="h-6 w-6 text-emerald-400" />
            System Design Testing Studio
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            {experienceMode === 'beginner'
              ? 'Adjust expected users and caching to see how much traffic reaches your database.'
              : 'Interactive analytical capacity & cache-offload model (4-layer architecture reference).'}
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/30">
          Analytical Estimate (Not Production Telemetry)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2 block">
          <span className="text-xs text-slate-400">Daily Active Users</span>
          <input
            type="number"
            min={100}
            value={dailyActiveUsers}
            onChange={(e) => setDailyActiveUsers(Math.max(100, Number(e.target.value) || 0))}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm"
          />
        </label>
        <label className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2 block">
          <span className="text-xs text-slate-400">Requests / User / Day</span>
          <input
            type="number"
            min={1}
            value={requestsPerUser}
            onChange={(e) => setRequestsPerUser(Math.max(1, Number(e.target.value) || 1))}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm"
          />
        </label>
        <label className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2 block">
          <span className="text-xs text-slate-400">Redis Cache Hit Rate ({cacheHitRate}%)</span>
          <input
            type="range"
            min={0}
            max={99}
            value={cacheHitRate}
            onChange={(e) => setCacheHitRate(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/50">
          <div className="text-xs text-slate-400">Average RPS (Estimated)</div>
          <div className="text-2xl font-bold mt-1">{avgRps.toLocaleString()} req/s</div>
        </div>
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/50">
          <div className="text-xs text-slate-400">Peak RPS (3x Burst Estimate)</div>
          <div className="text-2xl font-bold mt-1 text-sky-400">{peakRps.toLocaleString()} req/s</div>
        </div>
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/50">
          <div className="text-xs text-slate-400">Database Read Load (Post-Cache)</div>
          <div className="text-2xl font-bold mt-1 text-emerald-400">{dbReadRps.toLocaleString()} req/s</div>
        </div>
      </div>

      <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/30 text-xs text-slate-400 flex items-center gap-2">
        <Info className="h-4 w-4 text-amber-400 shrink-0" />
        <span>
          Assumptions: 86,400s/day uniform distribution with 3x peak burst factor. Full multi-layer
          architecture diagramming & failure simulation arrive in Sprint 6.
        </span>
      </div>
    </div>
  );
}
