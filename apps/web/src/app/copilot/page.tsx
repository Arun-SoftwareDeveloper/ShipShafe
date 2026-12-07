'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Bot, Loader2, Send } from 'lucide-react';
import { apiRequest, ApiClientError } from '@/lib/apiClient';
import { useAuthStore } from '@/store/useAuthStore';
import { OriginBadge } from '@/components/ui/StatusAndOrigin';
import { ErrorBanner } from '@/components/ui/FeedbackSystem';

export default function CopilotPage() {
  const token = useAuthStore((s) => s.token);
  const [prompt, setPrompt] = useState('Why did my email registration validation test fail earlier?');
  const [contextSnippet, setContextSnippet] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ answer: string; model: string; latencyMs: number } | null>(null);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (prompt.trim().length < 3) {
      setError('Please enter a question of at least 3 characters.');
      return;
    }
    if (!token) {
      setError('Sign in to send queries to POST /api/v1/copilot/chat.');
      return;
    }

    setLoading(true);
    try {
      const data = await apiRequest<{ answer: string; model: string; latencyMs: number }>(
        '/api/v1/copilot/chat',
        {
          method: 'POST',
          body: JSON.stringify({ question: prompt, contextSnippet: contextSnippet || undefined }),
        }
      );
      setResult(data);
    } catch (err) {
      setResult(null);
      setError(
        err instanceof ApiClientError
          ? err.message
          : 'Unable to reach /api/v1/copilot/chat.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Bot className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <h1 className="text-2xl font-bold">AI Engineering Copilot</h1>
            {result && <OriginBadge origin="measured" />}
          </div>
          <p className="text-sm text-slate-400">
            Provider-independent assistant (@shipshape/ai-engine) via POST /api/v1/copilot/chat.
          </p>
        </div>
        {!token && (
          <Link
            href="/login"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400"
          >
            Sign in for Live API
          </Link>
        )}
      </header>

      {error && <ErrorBanner title="Copilot Unavailable" message={error} />}

      <form onSubmit={handleAsk} className="ss-panel rounded-xl p-4 space-y-3">
        <label className="text-xs text-slate-400 block" htmlFor="copilot-input">
          Engineering Question
        </label>
        <div className="flex gap-2">
          <input
            id="copilot-input"
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="flex-1 ss-inset px-3 py-2 rounded-lg text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-3.5 w-3.5 motion-safe:animate-spin" /> : <Send className="h-3.5 w-3.5" aria-hidden="true" />}
            {loading ? 'Investigating...' : 'Investigate'}
          </button>
        </div>
        <label className="text-xs text-slate-400 block pt-1" htmlFor="copilot-context">
          Optional Log / Code Context (Wrapped in prompt-injection delimiters)
        </label>
        <textarea
          id="copilot-context"
          rows={2}
          value={contextSnippet}
          onChange={(e) => setContextSnippet(e.target.value)}
          placeholder="Paste failing test output or stack trace..."
          className="w-full ss-inset px-3 py-2 rounded-lg text-xs font-mono"
        />
      </form>

      {result && (
        <div className="ss-panel rounded-xl p-5 space-y-2 border-emerald-500/30">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Model: {result.model} ({result.latencyMs}ms)</span>
            <OriginBadge origin="measured" />
          </div>
          <p className="text-sm leading-relaxed text-slate-200">{result.answer}</p>
        </div>
      )}
    </div>
  );
}
