'use client';

import Link from 'next/link';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell, CheckCheck, Lock, Mail } from 'lucide-react';
import { apiRequest, ApiClientError } from '@/lib/apiClient';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';
import { ErrorBanner, SkeletonCard } from '@/components/ui/FeedbackSystem';

interface InAppItem {
  id: string;
  eventId: string;
  title: string;
  message: string;
  link: string;
  read: boolean;
  createdAt: string;
}

interface PrefsDTO {
  accountSecurity: boolean;
  workspaceAndProjects: boolean;
  backgroundJobs: boolean;
  systemAlerts: boolean;
  digestMode: 'immediate' | 'daily_digest';
}

export default function NotificationsPage() {
  const token = useAuthStore((s) => s.token);
  const pushToast = useToastStore((s) => s.push);
  const queryClient = useQueryClient();

  const notifQuery = useQuery({
    queryKey: ['notifications'],
    enabled: Boolean(token),
    queryFn: () =>
      apiRequest<{ unreadCount: number; items: InAppItem[] }>('/api/v1/notifications'),
  });

  const prefsQuery = useQuery({
    queryKey: ['notification-prefs'],
    enabled: Boolean(token),
    queryFn: () => apiRequest<PrefsDTO>('/api/v1/notifications/preferences'),
  });

  const handleMarkAllRead = async () => {
    try {
      await apiRequest('/api/v1/notifications/read-all', { method: 'PATCH' });
      await queryClient.invalidateQueries({ queryKey: ['notifications'] });
      pushToast({ variant: 'success', title: 'All notifications marked as read' });
    } catch (err) {
      pushToast({
        variant: 'error',
        title: 'Action failed',
        description: err instanceof ApiClientError ? err.message : 'Try again shortly.',
      });
    }
  };

  const handleTogglePref = async (key: keyof Omit<PrefsDTO, 'digestMode' | 'accountSecurity'>, val: boolean) => {
    try {
      await apiRequest('/api/v1/notifications/preferences', {
        method: 'PUT',
        body: JSON.stringify({ [key]: val }),
      });
      await queryClient.invalidateQueries({ queryKey: ['notification-prefs'] });
      pushToast({ variant: 'success', title: 'Preferences updated' });
    } catch (err) {
      pushToast({
        variant: 'error',
        title: 'Could not save preferences',
        description: err instanceof ApiClientError ? err.message : 'Try again shortly.',
      });
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/70 pb-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Bell className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            Notifications & Preferences
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Event-driven in-app alerts and transactional email preferences.
          </p>
        </div>
        {token && notifQuery.data && notifQuery.data.unreadCount > 0 && (
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-700 hover:bg-slate-800/40"
          >
            <CheckCheck className="h-3.5 w-3.5 text-emerald-400" />
            Mark all read ({notifQuery.data.unreadCount})
          </button>
        )}
      </header>

      {!token ? (
        <div className="ss-panel rounded-xl p-6 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-300 flex items-center gap-2">
            <Lock className="h-4 w-4 text-sky-400" />
            Sign in to view your notifications and manage email preferences.
          </div>
          <Link href="/login" className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950">
            Sign In
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold">In-App Notification Center</h2>
            {notifQuery.isLoading && <SkeletonCard lines={4} />}
            {notifQuery.isError && (
              <ErrorBanner message="Failed to load notifications." onRetry={() => notifQuery.refetch()} />
            )}
            {notifQuery.data && notifQuery.data.items.length === 0 && (
              <div className="ss-panel rounded-xl p-8 text-center text-xs text-slate-400">
                No notifications yet. Events appear here when you create workspaces, projects, or sign in.
              </div>
            )}
            {notifQuery.data?.items.map((item) => (
              <Link
                key={item.id}
                href={item.link}
                className={`block ss-panel rounded-xl p-4 transition ${
                  item.read ? 'opacity-75' : 'border-emerald-500/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">{item.title}</span>
                  <span className="text-[11px] font-mono text-slate-400">{item.eventId}</span>
                </div>
                <p className="text-xs text-slate-300 mt-1">{item.message}</p>
              </Link>
            ))}
          </div>

          <div className="ss-panel rounded-xl p-5 space-y-4 h-fit">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <Mail className="h-4 w-4 text-emerald-400" />
              Email Preferences
            </h2>
            {prefsQuery.data && (
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span>Account Security (Mandatory)</span>
                  <span className="text-emerald-400 font-medium">Always On</span>
                </div>
                {(
                  [
                    ['workspaceAndProjects', 'Workspaces & Projects'],
                    ['backgroundJobs', 'Background Worker Alerts'],
                    ['systemAlerts', 'System Health Alerts'],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} className="flex items-center justify-between cursor-pointer">
                    <span>{label}</span>
                    <input
                      type="checkbox"
                      checked={prefsQuery.data[key]}
                      onChange={(e) => handleTogglePref(key, e.target.checked)}
                      className="h-4 w-4 accent-emerald-500"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
