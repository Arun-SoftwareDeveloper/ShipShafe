'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Loader2, ShieldCheck } from 'lucide-react';
import type { AuthUserDTO, WorkspaceDTO } from '@shipshape/shared-types';
import { apiRequest, ApiClientError } from '@/lib/apiClient';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';

export default function RegisterPage() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const pushToast = useToastStore((s) => s.push);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setLoading(true);
    try {
      const data = await apiRequest<{
        token: string;
        user: AuthUserDTO;
        defaultWorkspace: WorkspaceDTO;
      }>('/api/v1/auth/register', {
        method: 'POST',
        token: null,
        body: JSON.stringify({ name, email, password }),
      });

      setSession(data.token, data.user, [data.defaultWorkspace]);
      pushToast({
        variant: 'success',
        title: 'Workspace created',
        description: `Welcome to ShipShape, ${data.user.name}`,
      });
      router.push('/onboarding');
    } catch (err) {
      if (err instanceof ApiClientError && err.status === 409) {
        setError('An account with this email already exists.');
      } else if (err instanceof ApiClientError) {
        setError(err.message);
      } else {
        setError('Please review your registration details and try again.');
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
          <h1 className="text-xl font-bold">Create ShipShape Account</h1>
          <p className="text-xs text-slate-400">Includes a personal workspace & onboarding guide</p>
        </div>
      </div>

      {error && (
        <div role="alert" className="p-3 rounded-lg border border-rose-500/35 bg-rose-500/10 text-xs text-rose-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="reg-name" className="block text-xs font-medium text-slate-300">
            Full Name <span className="text-rose-400">*</span>
          </label>
          <input
            id="reg-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Maya Lin"
            className="w-full ss-inset px-3 py-2 rounded-lg text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="reg-email" className="block text-xs font-medium text-slate-300">
            Email <span className="text-rose-400">*</span>
          </label>
          <input
            id="reg-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="maya@company.com"
            className="w-full ss-inset px-3 py-2 rounded-lg text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="reg-password" className="block text-xs font-medium text-slate-300">
            Password (min 8 chars) <span className="text-rose-400">*</span>
          </label>
          <input
            id="reg-password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full ss-inset px-3 py-2 rounded-lg text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
        >
          {loading && <Loader2 className="h-3.5 w-3.5 motion-safe:animate-spin" aria-hidden="true" />}
          {loading ? 'Creating workspace...' : 'Create Account'}
        </button>
      </form>

      <div className="pt-2 border-t border-slate-800/70 text-xs text-slate-400 text-center">
        Already have an account?{' '}
        <Link href="/login" className="text-emerald-400 hover:underline">
          Sign in
        </Link>
      </div>
    </div>
  );
}
