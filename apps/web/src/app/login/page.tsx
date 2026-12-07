'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react';
import type { AuthUserDTO, WorkspaceDTO } from '@shipshape/shared-types';
import { apiRequest, ApiClientError } from '@/lib/apiClient';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';

export default function LoginPage() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const pushToast = useToastStore((s) => s.push);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.includes('@') || password.length < 1) {
      setError('Please enter a valid email address and password.');
      return;
    }

    setLoading(true);
    try {
      const loginData = await apiRequest<{ token: string; user: AuthUserDTO }>(
        '/api/v1/auth/login',
        { method: 'POST', token: null, body: JSON.stringify({ email, password }) }
      );
      let workspaces: WorkspaceDTO[] = [];
      try {
        const me = await apiRequest<{ user: AuthUserDTO; workspaces: WorkspaceDTO[] }>(
          '/api/v1/auth/me',
          { token: loginData.token }
        );
        workspaces = me.workspaces;
      } catch {
        // ignore if /me fails; user can refresh workspaces later
      }
      setSession(loginData.token, loginData.user, workspaces);
      pushToast({ variant: 'success', title: 'Signed in', description: `Welcome back, ${loginData.user.name}` });
      router.push('/workspace');
    } catch (err) {
      if (err instanceof ApiClientError && err.status === 401) {
        setError('Invalid email or password. Please check your credentials and try again.');
      } else if (err instanceof ApiClientError) {
        setError(err.message);
      } else {
        setError('Unable to sign in right now. Please try again shortly.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-10 ss-panel rounded-2xl p-6 space-y-5">
      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-xl font-bold">Sign in to ShipShape</h1>
          <p className="text-xs text-slate-400">Access your workspaces, test runs & release gates</p>
        </div>
      </div>

      {error && (
        <div role="alert" className="p-3 rounded-lg border border-rose-500/35 bg-rose-500/10 text-xs text-rose-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="login-email" className="block text-xs font-medium text-slate-300">
            Email <span className="text-rose-400">*</span>
          </label>
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full ss-inset px-3 py-2 rounded-lg text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="login-password" className="block text-xs font-medium text-slate-300">
            Password <span className="text-rose-400">*</span>
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPwd ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full ss-inset px-3 py-2 pr-10 rounded-lg text-sm"
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              aria-label={showPwd ? 'Hide password' : 'Show password'}
              className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-200"
            >
              {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
        >
          {loading && <Loader2 className="h-3.5 w-3.5 motion-safe:animate-spin" aria-hidden="true" />}
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="pt-2 border-t border-slate-800/70 flex items-center justify-between text-xs text-slate-400">
        <Link href="/register" className="text-emerald-400 hover:underline">
          Create account
        </Link>
        <Link href="/demo" className="text-sky-400 hover:underline">
          Recruiter Guided Demo →
        </Link>
      </div>
    </div>
  );
}
