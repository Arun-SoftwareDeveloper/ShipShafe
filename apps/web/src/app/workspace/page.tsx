'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { FolderGit2, Loader2, Lock, Plus } from 'lucide-react';
import type { ProjectDTO } from '@shipshape/shared-types';
import { apiRequest, ApiClientError } from '@/lib/apiClient';
import { useAppStore } from '@/store/useAppStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';
import { ErrorBanner, SkeletonCard } from '@/components/ui/FeedbackSystem';

export default function WorkspacePage() {
  const experienceMode = useAppStore((s) => s.experienceMode);
  const { token, workspaces } = useAuthStore();
  const pushToast = useToastStore((s) => s.push);
  const queryClient = useQueryClient();

  const activeWorkspace = workspaces[0];
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [creating, setCreating] = useState(false);

  const projectsQuery = useQuery({
    queryKey: ['projects', activeWorkspace?.id],
    enabled: Boolean(token && activeWorkspace?.id),
    queryFn: () =>
      apiRequest<ProjectDTO[]>(`/api/v1/workspaces/${activeWorkspace.id}/projects`),
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !activeWorkspace) return;
    setCreating(true);
    try {
      const created = await apiRequest<ProjectDTO>(
        `/api/v1/workspaces/${activeWorkspace.id}/projects`,
        { method: 'POST', body: JSON.stringify({ name, slug }) }
      );
      setName('');
      setSlug('');
      pushToast({ variant: 'success', title: 'Project created', description: created.name });
      await queryClient.invalidateQueries({ queryKey: ['projects', activeWorkspace.id] });
    } catch (err) {
      pushToast({
        variant: 'error',
        title: 'Could not create project',
        description: err instanceof ApiClientError ? err.message : 'Check name and lowercase slug.',
      });
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="border-b border-slate-800/70 pb-4">
        <h1 className="text-2xl font-bold flex items-center gap-2.5">
          <FolderGit2 className="h-6 w-6 text-emerald-400" aria-hidden="true" />
          Projects & Workspaces
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          {experienceMode === 'beginner'
            ? 'Workspaces keep your team projects, tests, and security findings organized and private.'
            : 'Workspace-isolated projects backed by MongoDB indexes & server-side RBAC middleware.'}
        </p>
      </div>

      {!token ? (
        <div className="ss-panel rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-semibold flex items-center gap-2">
              <Lock className="h-4 w-4 text-sky-400" aria-hidden="true" />
              Sign in to manage live MongoDB projects
            </div>
            <p className="text-xs text-slate-400">
              Your workspace projects are protected by JWT authentication and server-side RBAC.
            </p>
          </div>
          <Link
            href="/login"
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 shrink-0"
          >
            Sign In
          </Link>
        </div>
      ) : (
        <>
          <form onSubmit={handleCreate} className="ss-panel rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            <label className="space-y-1 block">
              <span className="text-xs text-slate-400">Project Name</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Checkout Service"
                className="w-full ss-inset px-3 py-2 rounded-lg text-xs"
              />
            </label>
            <label className="space-y-1 block">
              <span className="text-xs text-slate-400">Slug (lowercase-hyphens)</span>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="checkout-service"
                className="w-full ss-inset px-3 py-2 rounded-lg text-xs font-mono"
              />
            </label>
            <button
              type="submit"
              disabled={creating}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
            >
              {creating ? <Loader2 className="h-3.5 w-3.5 motion-safe:animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
              {creating ? 'Creating...' : 'Create Project'}
            </button>
          </form>

          {projectsQuery.isLoading && <SkeletonCard lines={3} />}
          {projectsQuery.isError && (
            <ErrorBanner
              message="Could not fetch workspace projects from the API."
              onRetry={() => projectsQuery.refetch()}
            />
          )}
          {projectsQuery.data && projectsQuery.data.length === 0 && (
            <div className="ss-panel rounded-xl p-8 text-center text-xs text-slate-400">
              No projects in this workspace yet. Create your first project above.
            </div>
          )}
          {projectsQuery.data && projectsQuery.data.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projectsQuery.data.map((p) => (
                <div key={p.id} className="ss-panel rounded-xl p-4 space-y-1.5">
                  <div className="text-sm font-semibold">{p.name}</div>
                  <div className="text-xs font-mono text-slate-400">{p.slug} • {p.defaultBranch}</div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
