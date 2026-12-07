'use client';

import { ShieldAlert } from 'lucide-react';
import { SecurityFindingCard } from '@/components/ui/FindingCards';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';

export default function SecurityPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <ShieldAlert className="h-5 w-5 text-rose-400" aria-hidden="true" />
          <h1 className="text-2xl font-bold">Security Center</h1>
          <OriginBadge origin="simulated" />
        </div>
        <p className="text-sm text-slate-400">
          OWASP-aligned checks, dependency vulnerability scanning, SSRF defenses, and secret-redacted findings.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SecurityFindingCard
          title="Secret Scanning (Redacted)"
          severity="high"
          evidence="Demo fixture: ghp_***[REDACTED] detected in sample .env.demo"
          remediation="Remove secret from repository history and store encrypted via AES-256-GCM."
        />
        <SecurityFindingCard
          title="SSRF Protection Policy"
          severity="info"
          evidence="@shipshape/validation blocks 169.254.169.254 & RFC1918 ranges"
          remediation="Verified by unit test suite (TC-001)."
        />
      </div>
    </div>
  );
}
