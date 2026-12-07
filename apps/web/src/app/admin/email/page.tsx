'use client';

import Link from 'next/link';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Lock, MailCheck, RotateCcw } from 'lucide-react';
import { apiRequest, ApiClientError } from '@/lib/apiClient';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';
import { ErrorBanner, SkeletonTable } from '@/components/ui/FeedbackSystem';

interface DeliveryRow {
  id: string;
  eventId: string;
  templateId: string;
  recipientEmail: string;
  status: string;
  retryCount: number;
  providerError?: string;
  createdAt: string;
}

export default function AdminEmailPage() {
  const token = useAuthStore((s) => s.token);
  const pushToast = useToastStore((s) => s.push);
  const queryClient = useQueryClient();

  const deliveriesQuery = useQuery({
    queryKey: ['admin-email-deliveries'],
    enabled: Boolean(token),
    queryFn: () => apiRequest<DeliveryRow[]>('/api/v1/notifications/admin/deliveries'),
  });

  const handleRetry = async (id: string) => {
    try {
      const res = await apiRequest<{ status: string }>(
        `/api/v1/notifications/admin/deliveries/${id}/retry`,
        { method: 'POST' }
      );
      pushToast({ variant: 'info', title: `Retry status: ${res.status}` });
      await queryClient.invalidateQueries({ queryKey: ['admin-email-deliveries'] });
    } catch (err) {
      pushToast({
        variant: 'error',
        title: 'Retry failed',
        description: err instanceof ApiClientError ? err.message : 'Unable to retry delivery.',
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="border-b border-slate-800/70 pb-4">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <MailCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          Admin Email Delivery Monitoring
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Inspect queued, provider-accepted, and failed transactional emails (Owner/Admin only).
        </p>
      </header>

      {!token ? (
        <div className="ss-panel rounded-xl p-6 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-300 flex items-center gap-2">
            <Lock className="h-4 w-4 text-sky-400" />
            Sign in with an Owner or Admin account to inspect email delivery logs.
          </div>
          <Link href="/login" className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950">
            Sign In
          </Link>
        </div>
      ) : (
        <>
          {deliveriesQuery.isLoading && <SkeletonTable rows={4} />}
          {deliveriesQuery.isError && (
            <ErrorBanner
              message={
                deliveriesQuery.error instanceof ApiClientError
                  ? deliveriesQuery.error.message
                  : 'Failed to load email delivery logs.'
              }
              onRetry={() => deliveriesQuery.refetch()}
            />
          )}
          {deliveriesQuery.data && deliveriesQuery.data.length === 0 && (
            <div className="ss-panel rounded-xl p-8 text-center text-xs text-slate-400">
              No email delivery records persisted yet.
            </div>
          )}
          {deliveriesQuery.data && deliveriesQuery.data.length > 0 && (
            <div className="ss-panel rounded-xl overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800/70 text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Event</th>
                    <th className="px-4 py-3">Recipient</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Retries</th>
                    <th className="px-4 py-3">Error</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {deliveriesQuery.data.map((row) => (
                    <tr key={row.id}>
                      <td className="px-4 py-3 font-mono">{row.eventId}</td>
                      <td className="px-4 py-3">{row.recipientEmail}</td>
                      <td className="px-4 py-3 font-semibold">{row.status}</td>
                      <td className="px-4 py-3 tabular-nums">{row.retryCount}</td>
                      <td className="px-4 py-3 text-rose-300 max-w-xs truncate">{row.providerError ?? '—'}</td>
                      <td className="px-4 py-3">
                        {row.status === 'FAILED' && (
                          <button
                            type="button"
                            onClick={() => handleRetry(row.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-700 hover:bg-slate-800/50"
                          >
                            <RotateCcw className="h-3 w-3" />
                            Retry
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
