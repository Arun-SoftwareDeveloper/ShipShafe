'use client';

import { Kanban } from 'lucide-react';
import { TestStatusBadge } from '@/components/ui/StatusAndOrigin';

const COLUMNS = [
  { title: 'Done (Sprint 0 & 1)', status: 'passed' as const, items: ['PRD, Architecture & Threat Model', 'Monorepo + Express 5 + Auth/RBAC', 'Design System & Next.js UI Shell'] },
  { title: 'To Do (Sprint 2)', status: 'pending' as const, items: ['GitHub Repo Connector', 'AST & Route Discovery Worker', 'Architecture Dependency Graph'] },
  { title: 'Backlog (Sprint 3+)', status: 'pending' as const, items: ['AI Test Strategy Generator', 'Playwright + axe-core + k6 Runners', 'Release Quality Gate API'] },
];

export default function ManagementPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Kanban className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          Issues & Sprint Board
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Autonomous delivery tracking across Sprints 0–11.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {COLUMNS.map((col) => (
          <div key={col.title} className="ss-panel rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {col.title}
              </h2>
              <TestStatusBadge status={col.status} />
            </div>
            <ul className="space-y-2">
              {col.items.map((item) => (
                <li key={item} className="ss-inset p-3 rounded-lg text-xs font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
