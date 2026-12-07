'use client';

import { Camera } from 'lucide-react';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';

const SCREENSHOTS = [
  { file: '/screenshots/overview.png', title: 'Project Overview & Quality Control Center', desc: 'Live /health probe, CI/CD pipeline stages, Quality Gate verdict, and filterable test results.' },
  { file: '/screenshots/onboarding.png', title: 'Interactive 9-Step Onboarding', desc: 'Beginner-friendly walkthrough explaining software quality, automated testing, and release readiness.' },
  { file: '/screenshots/qa.png', title: 'QA Automation Center', desc: 'Browser & environment selection, test result table, and expandable Vitest execution logs.' },
  { file: '/screenshots/accessibility.png', title: 'Accessibility Lab (WCAG 2.2 AA)', desc: 'Automated axe-core findings, element selectors, suggested fixes, and compliance guidance.' },
  { file: '/screenshots/performance.png', title: 'Performance Engineering Lab (k6)', desc: 'p50/p95/p99 latency breakdown with explicit authorization modal before load execution.' },
  { file: '/screenshots/system-design.png', title: 'System Design Testing Studio', desc: 'Interactive RPS, peak burst, and Redis cache-offload analytical estimator.' },
  { file: '/screenshots/devops.png', title: 'DevOps Command Center', desc: 'GitHub Actions CI, Docker Compose healthchecks, and Kubernetes manifest inspection.' },
  { file: '/screenshots/security.png', title: 'Security Center', desc: 'Secret-redacted findings and SSRF defense verification.' },
  { file: '/screenshots/releases.png', title: 'Release Quality Gate', desc: 'Consolidated Pass/Blocked verdict with immutable exception audit dialog.' },
];

export default function ShowcasePage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Camera className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          <h1 className="text-2xl font-bold">Application Showcase</h1>
          <OriginBadge origin="measured" />
        </div>
        <p className="text-sm text-slate-400">
          Real screenshots captured directly from the running ShipShape Next.js application alongside original visual assets.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="ss-panel rounded-xl overflow-hidden">
          <img
            src="/illustrations/product-cover.jpg"
            alt="ShipShape Product Cover Illustration"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <div className="text-sm font-semibold">ShipShape Product Cover Asset</div>
            <p className="text-xs text-slate-400 mt-1">Original generated product cover illustration.</p>
          </div>
        </div>
        <div className="ss-panel rounded-xl overflow-hidden flex flex-col justify-between">
          <div className="p-4 bg-[#070b12] flex-1 flex items-center justify-center">
            <img
              src="/diagrams/source-to-gate.svg"
              alt="Source Code to Release Quality Gate Diagram"
              className="w-full h-auto"
            />
          </div>
          <div className="p-4">
            <div className="text-sm font-semibold">Source-to-Gate Architecture Diagram</div>
            <p className="text-xs text-slate-400 mt-1">End-to-end verification pipeline from AST scan to Release Gate.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SCREENSHOTS.map((shot) => (
          <div key={shot.file} className="ss-panel rounded-xl overflow-hidden">
            <img
              src={shot.file}
              alt={shot.title}
              className="w-full h-44 object-cover object-top border-b border-slate-800/70"
            />
            <div className="p-4 space-y-1">
              <div className="text-sm font-semibold">{shot.title}</div>
              <p className="text-xs text-slate-400">{shot.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
