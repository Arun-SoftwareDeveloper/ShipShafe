'use client';

import { AlertTriangle, CheckCircle2, Info, RefreshCw, X, XCircle } from 'lucide-react';
import { useToastStore, type ToastVariant } from '@/store/useToastStore';

export function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <div
      className="ss-panel rounded-xl p-5 space-y-3"
      aria-busy="true"
      aria-label="Loading content"
    >
      <div className="h-4 w-1/3 rounded bg-slate-800/80 motion-safe:animate-pulse" />
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={idx}
          className="h-3 rounded bg-slate-800/60 motion-safe:animate-pulse"
          style={{ width: `${85 - idx * 12}%` }}
        />
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 4 }: { rows?: number }) {
  return (
    <div
      className="ss-panel rounded-xl overflow-hidden"
      aria-busy="true"
      aria-label="Loading table rows"
    >
      <div className="p-4 border-b border-slate-800/70 flex justify-between">
        <div className="h-7 w-48 rounded bg-slate-800/70 motion-safe:animate-pulse" />
        <div className="h-7 w-28 rounded bg-slate-800/70 motion-safe:animate-pulse" />
      </div>
      <div className="divide-y divide-slate-800/50">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="px-4 py-3.5 flex items-center justify-between gap-4">
            <div className="h-3.5 w-1/3 rounded bg-slate-800/60 motion-safe:animate-pulse" />
            <div className="h-3.5 w-20 rounded bg-slate-800/60 motion-safe:animate-pulse" />
            <div className="h-5 w-16 rounded-full bg-slate-800/70 motion-safe:animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ErrorBanner({
  title = 'Unable to load data',
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div className="flex items-start gap-2.5">
        <XCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs space-y-0.5">
          <div className="font-semibold text-rose-300">{title}</div>
          <div className="text-slate-300">{message}</div>
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-rose-500/40 text-rose-200 hover:bg-rose-500/20 shrink-0"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Retry
        </button>
      )}
    </div>
  );
}

const TOAST_ICON: Record<ToastVariant, typeof Info> = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

const TOAST_BORDER: Record<ToastVariant, string> = {
  success: 'border-emerald-500/40 text-emerald-300',
  error: 'border-rose-500/40 text-rose-300',
  warning: 'border-amber-500/40 text-amber-300',
  info: 'border-sky-500/40 text-sky-300',
};

export function ToastViewport() {
  const { toasts, dismiss } = useToastStore();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((t) => {
        const Icon = TOAST_ICON[t.variant];
        return (
          <div
            key={t.id}
            role="status"
            className={`ss-panel pointer-events-auto rounded-xl border p-3.5 shadow-xl flex items-start justify-between gap-2.5 ${TOAST_BORDER[t.variant]}`}
          >
            <div className="flex items-start gap-2">
              <Icon className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs space-y-0.5">
                <div className="font-semibold">{t.title}</div>
                {t.description && <div className="text-slate-300">{t.description}</div>}
              </div>
            </div>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss notification"
              className="text-slate-400 hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
