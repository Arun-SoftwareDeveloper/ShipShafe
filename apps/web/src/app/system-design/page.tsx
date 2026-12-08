'use client';

import { useState } from 'react';
import { Boxes, Cpu, Database, Info, Layers, ShieldAlert } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';

type ArchStyle = 'modular-monolith' | 'microservices' | 'event-driven' | 'serverless';

const ARCH_COMPARISON: Record<
  ArchStyle,
  { title: string; pros: string; tradeoffs: string; bestFor: string }
> = {
  'modular-monolith': {
    title: 'Modular Monolith',
    pros: 'Zero network hop overhead, simple deployments, strong transactional consistency.',
    tradeoffs: 'Shared runtime scaling; requires strict module boundaries to avoid coupling.',
    bestFor: 'Early-to-mid-stage teams (5–30 engineers) prioritizing velocity and reliability.',
  },
  microservices: {
    title: 'Microservices (4-Layer)',
    pros: 'Independent service scaling, polyglot runtimes (Node.js, Python, Go), fault isolation.',
    tradeoffs: 'Distributed tracing, network latency, and DevOps/K8s operational complexity.',
    bestFor: 'High-scale platforms with distinct domain teams and independent SLAs.',
  },
  'event-driven': {
    title: 'Event-Driven (Queues + Workers)',
    pros: 'Absorbs traffic spikes via Redis/BullMQ or Kafka, decouples producers from consumers.',
    tradeoffs: 'Eventual consistency, dead-letter queue management, idempotency requirements.',
    bestFor: 'Async workloads: test runners, email pipelines, webhooks, and batch processing.',
  },
  serverless: {
    title: 'Serverless / Edge',
    pros: 'Pay-per-execution, zero idle compute cost, automatic horizontal scaling.',
    tradeoffs: 'Cold starts, vendor lock-in, and connection-pool limits on relational DBs.',
    bestFor: 'Bursty APIs, scheduled jobs, and lightweight webhook handlers.',
  },
};

export default function SystemDesignPage() {
  const experienceMode = useAppStore((s) => s.experienceMode);
  const [dailyActiveUsers, setDailyActiveUsers] = useState(50000);
  const [requestsPerUser, setRequestsPerUser] = useState(20);
  const [cacheHitRate, setCacheHitRate] = useState(80);
  const [avgPayloadKb, setAvgPayloadKb] = useState(8);
  const [dbLatencyMs, setDbLatencyMs] = useState(12);
  const [archStyle, setArchStyle] = useState<ArchStyle>('microservices');

  const totalDailyRequests = dailyActiveUsers * requestsPerUser;
  const avgRps = Math.round(totalDailyRequests / 86400);
  const peakRps = avgRps * 3;
  const dbReadRps = Math.round(peakRps * (1 - cacheHitRate / 100));
  const bandwidthMbps = Number(((peakRps * avgPayloadKb * 8) / 1000).toFixed(2));
  const dailyStorageGb = Number(((totalDailyRequests * 0.5) / (1024 * 1024)).toFixed(2));
  const estimatedP95Ms = Math.round(dbLatencyMs * (1 - cacheHitRate / 100) * 2.2 + 15);
  const monthlyComputeUsd = Math.max(25, Math.round(peakRps * 0.45));
  const monthlyComputeInr = monthlyComputeUsd * 84;

  const selectedArch = ARCH_COMPARISON[archStyle];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2.5">
            <Boxes className="h-6 w-6 text-emerald-400" aria-hidden="true" />
            System Design Testing Studio
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            {experienceMode === 'beginner'
              ? 'Model expected users, caching, and architecture styles to spot bottlenecks before writing production infrastructure.'
              : 'Interactive 4-layer capacity, latency, bandwidth, resilience, and USD/INR regional cost estimator.'}
          </p>
        </div>
        <OriginBadge origin="estimated" />
      </header>

      {/* Scenario Inputs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <label className="ss-panel rounded-xl p-3.5 space-y-1.5 block">
          <span className="text-xs text-slate-400">Daily Active Users</span>
          <input
            type="number"
            min={100}
            value={dailyActiveUsers}
            onChange={(e) => setDailyActiveUsers(Math.max(100, Number(e.target.value) || 0))}
            className="w-full ss-inset px-2.5 py-1.5 rounded-lg text-sm tabular-nums"
          />
        </label>
        <label className="ss-panel rounded-xl p-3.5 space-y-1.5 block">
          <span className="text-xs text-slate-400">Requests / User / Day</span>
          <input
            type="number"
            min={1}
            value={requestsPerUser}
            onChange={(e) => setRequestsPerUser(Math.max(1, Number(e.target.value) || 1))}
            className="w-full ss-inset px-2.5 py-1.5 rounded-lg text-sm tabular-nums"
          />
        </label>
        <label className="ss-panel rounded-xl p-3.5 space-y-1.5 block">
          <span className="text-xs text-slate-400">Avg Payload (KB)</span>
          <input
            type="number"
            min={1}
            value={avgPayloadKb}
            onChange={(e) => setAvgPayloadKb(Math.max(1, Number(e.target.value) || 1))}
            className="w-full ss-inset px-2.5 py-1.5 rounded-lg text-sm tabular-nums"
          />
        </label>
        <label className="ss-panel rounded-xl p-3.5 space-y-1.5 block">
          <span className="text-xs text-slate-400">DB Latency (ms)</span>
          <input
            type="number"
            min={1}
            value={dbLatencyMs}
            onChange={(e) => setDbLatencyMs(Math.max(1, Number(e.target.value) || 1))}
            className="w-full ss-inset px-2.5 py-1.5 rounded-lg text-sm tabular-nums"
          />
        </label>
        <label className="ss-panel rounded-xl p-3.5 space-y-1.5 block">
          <span className="text-xs text-slate-400">Redis Hit Rate ({cacheHitRate}%)</span>
          <input
            type="range"
            min={0}
            max={99}
            value={cacheHitRate}
            onChange={(e) => setCacheHitRate(Number(e.target.value))}
            className="w-full accent-emerald-500 mt-2"
          />
        </label>
      </section>

      {/* Analytical Outputs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="ss-panel rounded-xl p-4">
          <div className="text-xs text-slate-400">Average / Peak RPS</div>
          <div className="text-xl font-bold mt-1 tabular-nums">
            {avgRps.toLocaleString()} / <span className="text-sky-400">{peakRps.toLocaleString()}</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">3x peak burst factor</div>
        </div>
        <div className="ss-panel rounded-xl p-4">
          <div className="text-xs text-slate-400">DB Read Load (Post-Cache)</div>
          <div className="text-xl font-bold mt-1 text-emerald-400 tabular-nums">
            {dbReadRps.toLocaleString()} req/s
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Est. p95 latency: ~{estimatedP95Ms}ms</div>
        </div>
        <div className="ss-panel rounded-xl p-4">
          <div className="text-xs text-slate-400">Peak Bandwidth & Storage</div>
          <div className="text-xl font-bold mt-1 tabular-nums">{bandwidthMbps} Mbps</div>
          <div className="text-[11px] text-slate-400 mt-1">~{dailyStorageGb} GB/day audit logs</div>
        </div>
        <div className="ss-panel rounded-xl p-4">
          <div className="text-xs text-slate-400">Est. Compute Cost (ap-south-1)</div>
          <div className="text-xl font-bold mt-1 tabular-nums">
            ${monthlyComputeUsd}/mo <span className="text-xs font-normal text-slate-400">(~₹{monthlyComputeInr.toLocaleString()})</span>
          </div>
          <div className="text-[11px] text-amber-300 mt-1">Rough analytical estimate</div>
        </div>
      </section>

      {/* 4-Layer Reference Architecture & Resilience */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="ss-panel rounded-xl p-5 space-y-3">
          <h2 className="text-sm font-semibold flex items-center gap-2">
            <Layers className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            4-Layer Reference Blueprint
          </h2>
          <div className="space-y-2 text-xs">
            <div className="ss-inset p-3 rounded-lg flex items-center justify-between">
              <span className="font-semibold text-emerald-400">1. Client Layer</span>
              <span className="text-slate-300">Next.js 15 Web • Mobile • Admin Dashboard</span>
            </div>
            <div className="ss-inset p-3 rounded-lg flex items-center justify-between">
              <span className="font-semibold text-amber-300">2. API Gateway</span>
              <span className="text-slate-300">JWT Auth • Rate Limiting • SSRF Guard</span>
            </div>
            <div className="ss-inset p-3 rounded-lg flex items-center justify-between">
              <span className="font-semibold text-sky-400">3. Service & Worker Layer</span>
              <span className="text-slate-300">Express 5 API • BullMQ Workers • AI Engine</span>
            </div>
            <div className="ss-inset p-3 rounded-lg flex items-center justify-between">
              <span className="font-semibold text-rose-400">4. Data & Queue Layer</span>
              <span className="text-slate-300">MongoDB 7 • Redis 7 • Object Storage</span>
            </div>
          </div>
        </div>

        <div className="ss-panel rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <Cpu className="h-4 w-4 text-sky-400" aria-hidden="true" />
              Architecture Style Comparison
            </h2>
            <select
              value={archStyle}
              onChange={(e) => setArchStyle(e.target.value as ArchStyle)}
              aria-label="Select architecture style"
              className="ss-inset px-2.5 py-1 rounded text-xs"
            >
              <option value="modular-monolith">Modular Monolith</option>
              <option value="microservices">Microservices</option>
              <option value="event-driven">Event-Driven</option>
              <option value="serverless">Serverless</option>
            </select>
          </div>
          <div className="ss-inset p-4 rounded-lg space-y-2 text-xs">
            <div className="font-semibold text-sm text-emerald-400">{selectedArch.title}</div>
            <p><strong className="text-slate-200">Strengths:</strong> {selectedArch.pros}</p>
            <p><strong className="text-slate-200">Trade-offs:</strong> {selectedArch.tradeoffs}</p>
            <p><strong className="text-slate-200">Best Fit:</strong> {selectedArch.bestFor}</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Database className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            <span>Idempotency keys + exponential backoff prevent retry storms on queue backlogs.</span>
          </div>
        </div>
      </section>

      <div className="ss-panel rounded-xl p-4 text-xs text-slate-400 flex items-start gap-2.5">
        <ShieldAlert className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          <strong className="text-slate-200">Assumptions Disclosure:</strong> All RPS, latency,
          bandwidth, and USD/INR cost figures above are <em>Analytical Estimates</em> assuming a
          uniform 86,400s/day distribution, 3x burst multiplier, and 0.5 KB average audit record.
          They are not live production measurements.
        </span>
      </div>
    </div>
  );
}
