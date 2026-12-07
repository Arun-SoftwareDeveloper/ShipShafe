'use client';

import Link from 'next/link';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-lg mx-auto my-16 ss-panel rounded-2xl p-8 text-center space-y-4">
      <div className="mx-auto h-11 w-11 rounded-full bg-rose-500/15 text-rose-400 flex items-center justify-center">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h1 className="text-xl font-bold">Something went wrong on our end</h1>
      <p className="text-sm text-slate-400">
        We encountered an unexpected error while loading this view. Your data is safe—try
        refreshing or returning to the overview.
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Try Again
        </button>
        <Link
          href="/"
          className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-700 hover:bg-slate-800/40"
        >
          Return to Overview
        </Link>
      </div>
    </div>
  );
}
