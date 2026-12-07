'use client';

import { ArrowRight } from 'lucide-react';
import { TestStatusBadge, type TestStatus } from './StatusAndOrigin';

export interface PipelineStage {
  id: string;
  name: string;
  subtitle: string;
  status: TestStatus;
  duration?: string;
}

export function PipelineVisualizer({
  stages,
  selectedId,
  onSelect,
}: {
  stages: PipelineStage[];
  selectedId?: string;
  onSelect?: (id: string) => void;
}) {
  return (
    <div
      className="flex flex-col lg:flex-row lg:items-center gap-2.5 overflow-x-auto pb-1"
      role="list"
      aria-label="CI/CD Pipeline Stages"
    >
      {stages.map((stage, idx) => {
        const isSelected = selectedId === stage.id;
        return (
          <div key={stage.id} className="flex items-center gap-2.5 shrink-0" role="listitem">
            <button
              type="button"
              onClick={() => onSelect?.(stage.id)}
              className={`text-left px-4 py-3 rounded-xl border transition-colors min-w-[175px] focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                isSelected
                  ? 'border-emerald-500/60 bg-emerald-500/10'
                  : 'ss-panel hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-semibold">{stage.name}</span>
                {stage.duration && (
                  <span className="text-[11px] text-slate-400 tabular-nums">{stage.duration}</span>
                )}
              </div>
              <div className="text-[11px] text-slate-400 mb-2">{stage.subtitle}</div>
              <TestStatusBadge status={stage.status} />
            </button>
            {idx < stages.length - 1 && (
              <ArrowRight className="h-4 w-4 text-slate-500 hidden lg:block shrink-0" aria-hidden="true" />
            )}
          </div>
        );
      })}
    </div>
  );
}
