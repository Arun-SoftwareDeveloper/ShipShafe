'use client';

import { useState } from 'react';
import { BookOpen, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';

const STEPS = [
  {
    title: '1. Create a Project',
    concept: 'Software Quality',
    explanation:
      'Software quality means your app works reliably, loads fast, protects user data, and is usable by everyone—including people using keyboards or screen readers.',
    actionLabel: 'Create Demo Project "checkout-demo-app"',
    result: 'Created project checkout-demo-app in ShipShape Demo Org (Simulated).',
  },
  {
    title: '2. Connect a Sample Repository',
    concept: 'What is a Repository?',
    explanation:
      'A repository (repo) is the version-controlled folder holding your source code, configuration files, and tests. ShipShape inspects it read-only without running untrusted code.',
    actionLabel: 'Connect Sample Repository',
    result: 'Connected checkout-demo-app (Next.js + Express + MongoDB detected).',
  },
  {
    title: '3. Configure Test Settings',
    concept: 'Automated Testing',
    explanation:
      'Automated tests are repeatable scripts that verify your code automatically on every change, catching bugs before users see them.',
    actionLabel: 'Enable Unit, API & Accessibility Checks',
    result: 'Configured Vitest unit, Supertest API, and axe-core WCAG 2.2 AA suites.',
  },
  {
    title: '4. Run a Sample Test',
    concept: 'API & Browser Testing',
    explanation:
      'API testing checks that backend endpoints return the right status codes and data. Browser testing clicks through real pages like a user.',
    actionLabel: 'Run Sample Suite (Simulated)',
    result: 'Ran 5 sample checks: 4 passed, 1 accessibility issue found (Demo Fixture).',
  },
  {
    title: '5. Review Test Results',
    concept: 'Accessibility (WCAG 2.2)',
    explanation:
      'Accessibility ensures people using screen readers, keyboards, or high-contrast displays can use every button and form.',
    actionLabel: 'View Failing Check',
    result: 'Found missing <label> on input#checkout-promo-code (WCAG 1.3.1 / 4.1.2).',
  },
  {
    title: '6. Inspect the Issue',
    concept: 'Performance & CI/CD',
    explanation:
      'Performance testing measures response times (p95/p99) under load. CI/CD automates building and testing every code change.',
    actionLabel: 'Inspect Remediation Patch',
    result: 'Suggested fix: Associate <label htmlFor="checkout-promo-code">Promo Code</label>.',
  },
  {
    title: '7. Simulate Applying the Fix',
    concept: 'Fix Verification',
    explanation:
      'ShipShape never marks a bug fixed just because AI says so—it requires a fresh passing test run as evidence.',
    actionLabel: 'Apply Simulated Fix',
    result: 'Patch applied to demo fixture.',
  },
  {
    title: '8. Re-run the Test',
    concept: 'Regression Verification',
    explanation:
      'Re-running confirms the fix actually works and did not break anything else.',
    actionLabel: 'Re-run Accessibility Check',
    result: '5/5 sample checks now pass (Demo Fixture).',
  },
  {
    title: '9. Review Release Readiness',
    concept: 'Release Quality Gate',
    explanation:
      'A Release Quality Gate combines test, accessibility, security, performance, and build checks into one clear Pass or Blocked verdict.',
    actionLabel: 'Evaluate Release Gate',
    result: 'Release Quality Gate: PASS (Demo Walkthrough Complete).',
  },
];

export default function OnboardingPage() {
  const [stepIdx, setStepIdx] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);

  const step = STEPS[stepIdx];
  const isDone = completed.includes(stepIdx);

  const handleRunStep = () => {
    if (!isDone) setCompleted((prev) => [...prev, stepIdx]);
  };

  const handleRestart = () => {
    setCompleted([]);
    setStepIdx(0);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/70 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <h1 className="text-2xl font-bold">Interactive Onboarding Guide</h1>
            <OriginBadge origin="simulated" />
          </div>
          <p className="text-sm text-slate-400">
            New to software testing? Walk through all 9 steps from creating a project to shipping safely.
          </p>
        </div>
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-700 hover:bg-slate-800/40"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Restart Onboarding
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="ss-panel rounded-xl p-4 space-y-1.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            9-Step Walkthrough ({completed.length}/9)
          </div>
          {STEPS.map((s, idx) => {
            const done = completed.includes(idx);
            const active = idx === stepIdx;
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-400 font-semibold border border-emerald-500/30'
                    : 'text-slate-300 hover:bg-slate-800/50'
                }`}
              >
                <span className="truncate">{s.title}</span>
                {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-2 ss-panel rounded-xl p-6 space-y-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Concept: {step.concept}
            </div>
            <h2 className="text-xl font-bold">{step.title}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{step.explanation}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRunStep}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400"
            >
              {step.actionLabel}
            </button>
            {stepIdx < STEPS.length - 1 && (
              <button
                type="button"
                onClick={() => setStepIdx((i) => Math.min(STEPS.length - 1, i + 1))}
                className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-700 hover:bg-slate-800/40"
              >
                Next Step →
              </button>
            )}
          </div>

          {isDone && (
            <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-300">
              <strong>Simulated Step Output:</strong> {step.result}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
