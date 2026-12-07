'use client';

import { Accessibility, Info } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { AccessibilityIssueCard } from '@/components/ui/FindingCards';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';

export default function AccessibilityLabPage() {
  const experienceMode = useAppStore((s) => s.experienceMode);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Accessibility className="h-5 w-5 text-sky-400" aria-hidden="true" />
          <h1 className="text-2xl font-bold">Accessibility Lab (WCAG 2.2 A/AA)</h1>
          <OriginBadge origin="simulated" />
        </div>
        <p className="text-sm text-slate-400">
          {experienceMode === 'beginner'
            ? 'Find missing form labels, low color contrast, and keyboard traps before users encounter them.'
            : 'Automated @axe-core/playwright rules combined with keyboard focus-order and ARIA semantics.'}
        </p>
      </header>

      <div className="ss-panel rounded-xl p-4 flex items-start gap-3 text-xs text-slate-300">
        <Info className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <strong>Automated vs. Full Compliance:</strong> Automated <code>axe-core</code> checks
          reliably detect structural, contrast, and label defects, but full WCAG 2.2 AA compliance
          still requires manual keyboard and screen-reader verification.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AccessibilityIssueCard
          criterion="WCAG 1.3.1 / 4.1.2 — Form Label Missing"
          impact="critical"
          selector="input#checkout-promo-code"
          summary="Demo fixture input lacks an associated <label> or aria-label."
          fix="Add <label htmlFor='checkout-promo-code'>Promo Code</label> or aria-label."
        />
        <AccessibilityIssueCard
          criterion="WCAG 2.4.7 — Focus Visible"
          impact="high"
          selector="button.demo-icon-action"
          summary="Demo fixture icon button suppresses focus outline without replacement."
          fix="Apply focus-visible:outline-2 focus-visible:outline-emerald-400."
        />
      </div>
    </div>
  );
}
