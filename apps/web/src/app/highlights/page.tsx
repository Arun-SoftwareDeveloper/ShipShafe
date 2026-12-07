'use client';

import { Cpu, Database, Lock, TestTube2 } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Cpu,
    title: 'Modular TypeScript Monorepo',
    detail:
      '7 workspaces across apps/web (Next.js 15 App Router, React 19, Tailwind v4), apps/api (Express 5), apps/worker & apps/scheduler (BullMQ + Redis), and shared packages.',
  },
  {
    icon: Lock,
    title: 'Security & Execution Isolation',
    detail:
      'Server-side RBAC (Owner..Viewer), workspace tenant isolation, AES-256-GCM token encryption, SSRF target blocking, secret redaction, and explicit approval dialogs.',
  },
  {
    icon: TestTube2,
    title: 'Self-Testing Engineering Rigor',
    detail:
      'Verified with Vitest + Supertest API/unit suites, Playwright screenshot capture, and shared @universe/ui Testing Library component tests.',
  },
  {
    icon: Database,
    title: 'Data Integrity & Provenance',
    detail:
      '27-collection MongoDB schema design with bounded documents and explicit Measured vs. Simulated vs. Analytical Estimate provenance on every metric.',
  },
];

export default function HighlightsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4">
        <h1 className="text-2xl font-bold">Engineering Highlights</h1>
        <p className="text-sm text-slate-400 mt-1">
          Architectural, security, QA automation, and design-system decisions behind ShipShape.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {HIGHLIGHTS.map((h) => {
          const Icon = h.icon;
          return (
            <div key={h.title} className="ss-panel rounded-xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{h.title}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{h.detail}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
