'use client';

import Link from 'next/link';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';

const DEMO_TOUR = [
  { step: '1. Project & Repo Intelligence', href: '/repositories', detail: 'Inspect tech stack, API routes & technical debt.' },
  { step: '2. Automated QA Execution', href: '/qa', detail: 'Review real Vitest/Supertest results & demo E2E fixtures.' },
  { step: '3. Accessibility Lab', href: '/accessibility', detail: 'Inspect WCAG 2.2 AA findings & remediation guidance.' },
  { step: '4. Performance Lab (k6)', href: '/performance', detail: 'Review p50/p95/p99 latency & authorization guardrails.' },
  { step: '5. System Design Studio', href: '/system-design', detail: 'Model RPS, peak burst & Redis cache offload.' },
  { step: '6. Security & DevOps', href: '/security', detail: 'Verify SSRF blocking, secret redaction & Docker healthchecks.' },
  { step: '7. Release Quality Gate', href: '/releases', detail: 'Inspect Pass/Blocked gate verdict & exception audit trail.' },
  { step: '8. Engineering Highlights', href: '/highlights', detail: 'Review full-stack architecture & quality engineering decisions.' },
];

export default function DemoPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <PlayCircle className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          <h1 className="text-2xl font-bold">Guided Recruiter Demo (5–10 Minutes)</h1>
          <OriginBadge origin="simulated" />
        </div>
        <p className="text-sm text-slate-400">
          Follow this structured 8-step tour to evaluate ShipShape end-to-end. Measured foundation
          results and simulated demo fixtures are explicitly labelled on every screen.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DEMO_TOUR.map((item) => (
          <Link
            key={item.step}
            href={item.href}
            className="ss-panel rounded-xl p-4 hover:border-emerald-500/40 transition flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-sm font-semibold">{item.step}</div>
              <div className="text-xs text-slate-400 mt-1">{item.detail}</div>
            </div>
            <ArrowRight className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}
