'use client';

import Link from 'next/link';
import { useState } from 'react';
import { GitBranch, Loader2, Lock, Play } from 'lucide-react';
import { apiRequest, ApiClientError } from '@/lib/apiClient';
import { useAppStore } from '@/store/useAppStore';
import { useAuthStore } from '@/store/useAuthStore';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';
import { ErrorBanner } from '@/components/ui/FeedbackSystem';

interface RepoReport {
  rootPath: string;
  totalFiles: number;
  totalLines: number;
  frameworks: string[];
  dependencies: string[];
  apiRoutes: Array<{ method: string; path: string; file: string }>;
  databaseModels: Array<{ name: string; file: string }>;
  techDebtFindings: Array<{ severity: string; message: string; file: string }>;
  analyzedAt: string;
}

export default function RepositoriesPage() {
  const experienceMode = useAppStore((s) => s.experienceMode);
  const token = useAuthStore((s) => s.token);
  const [target, setTarget] = useState<'shipshape' | 'tracemind' | 'replayharbor' | 'careertrace'>('shipshape');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<RepoReport | null>(null);

  const handleAnalyze = async () => {
    setError(null);
    setLoading(true);
    try {
      const data = await apiRequest<RepoReport>('/api/v1/repositories/analyze', {
        method: 'POST',
        body: JSON.stringify({ target }),
      });
      setReport(data);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Failed to analyze repository.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <GitBranch className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <h1 className="text-2xl font-bold">Repository Explorer & Intelligence</h1>
            {report && <OriginBadge origin="measured" />}
          </div>
          <p className="text-sm text-slate-400">
            {experienceMode === 'beginner'
              ? 'Inspect frameworks, API endpoints, databases, and technical debt without running untrusted code.'
              : 'Read-only static repository analyzer (@shipshape/repo-analyzer) via POST /api/v1/repositories/analyze.'}
          </p>
        </div>

        {token && (
          <div className="flex items-center gap-2">
            <select
              value={target}
              onChange={(e) => setTarget(e.target.value as typeof target)}
              aria-label="Select repository target"
              className="ss-inset px-3 py-2 rounded-lg text-xs"
            >
              <option value="shipshape">shipshape</option>
              <option value="tracemind">tracemind</option>
              <option value="replayharbor">replayharbor</option>
              <option value="careertrace">careertrace</option>
            </select>
            <button
              type="button"
              disabled={loading}
              onClick={handleAnalyze}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-3.5 w-3.5 motion-safe:animate-spin" /> : <Play className="h-3.5 w-3.5" />}
              {loading ? 'Analyzing...' : 'Analyze Repo'}
            </button>
          </div>
        )}
      </header>

      {!token ? (
        <div className="ss-panel rounded-xl p-6 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-300 flex items-center gap-2">
            <Lock className="h-4 w-4 text-sky-400" />
            Sign in to run live read-only static analysis on workspace repositories.
          </div>
          <Link href="/login" className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950">
            Sign In
          </Link>
        </div>
      ) : (
        <>
          {error && <ErrorBanner message={error} onRetry={handleAnalyze} />}
          {!report && !loading && (
            <div className="ss-panel rounded-xl p-8 text-center text-xs text-slate-400">
              Select a workspace repository above and click <strong>Analyze Repo</strong> to inspect frameworks, API routes, and Mongoose models.
            </div>
          )}
          {report && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="ss-panel rounded-xl p-4 space-y-1">
                  <div className="text-xs text-slate-400">Source Files & LOC</div>
                  <div className="text-xl font-bold tabular-nums">{report.totalFiles} files</div>
                  <div className="text-xs text-slate-400 tabular-nums">{report.totalLines.toLocaleString()} lines</div>
                </div>
                <div className="ss-panel rounded-xl p-4 space-y-1">
                  <div className="text-xs text-slate-400">Detected Frameworks</div>
                  <div className="text-xs font-semibold text-emerald-400">{report.frameworks.join(' • ') || 'None'}</div>
                </div>
                <div className="ss-panel rounded-xl p-4 space-y-1">
                  <div className="text-xs text-slate-400">API Routes & DB Models</div>
                  <div className="text-xl font-bold tabular-nums">{report.apiRoutes.length} routes • {report.databaseModels.length} models</div>
                </div>
              </div>
              <div className="ss-panel rounded-xl p-4 space-y-2">
                <div className="text-xs font-semibold">Discovered API Endpoints</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                  {report.apiRoutes.map((r, i) => (
                    <div key={i} className="ss-inset px-3 py-1.5 rounded">
                      <span className="text-emerald-400">{r.method}</span> {r.path} <span className="text-slate-500">({r.file})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
