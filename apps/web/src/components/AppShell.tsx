'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import {
  Accessibility,
  Activity,
  Bot,
  Boxes,
  CheckCircle2,
  Container,
  FileCheck2,
  FolderGit2,
  Gauge,
  GitBranch,
  Kanban,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Moon,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useAuthStore } from '@/store/useAuthStore';

const NAV_GROUPS = [
  {
    label: 'Workspace',
    items: [
      { href: '/', label: 'Project Overview', icon: LayoutDashboard },
      { href: '/onboarding', label: 'Onboarding Guide', icon: Sparkles },
      { href: '/demo', label: 'Recruiter Demo', icon: ShieldCheck },
      { href: '/workspace', label: 'Projects', icon: FolderGit2 },
      { href: '/repositories', label: 'Repository Explorer', icon: GitBranch },
    ],
  },
  {
    label: 'Quality Engineering',
    items: [
      { href: '/qa', label: 'QA Automation', icon: CheckCircle2 },
      { href: '/accessibility', label: 'Accessibility Lab', icon: Accessibility },
      { href: '/performance', label: 'Performance Lab', icon: Gauge },
    ],
  },
  {
    label: 'System Design',
    items: [{ href: '/system-design', label: 'Architecture Studio', icon: Boxes }],
  },
  {
    label: 'DevOps & Security',
    items: [
      { href: '/devops', label: 'DevOps Center', icon: Container },
      { href: '/security', label: 'Security Center', icon: ShieldAlert },
      { href: '/observability', label: 'Observability', icon: Activity },
    ],
  },
  {
    label: 'AI & Management',
    items: [
      { href: '/copilot', label: 'Engineering Copilot', icon: Bot },
      { href: '/releases', label: 'Release Quality Gate', icon: ShieldCheck },
      { href: '/management', label: 'Issues & Sprints', icon: Kanban },
      { href: '/notifications', label: 'Notifications', icon: Activity },
      { href: '/admin/email', label: 'Email Delivery', icon: FileCheck2 },
      { href: '/reports', label: 'Reports', icon: FileCheck2 },
      { href: '/showcase', label: 'App Showcase', icon: LayoutDashboard },
      { href: '/highlights', label: 'Eng Highlights', icon: Terminal },
    ],
  },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { experienceMode, setExperienceMode, theme, toggleTheme } = useAppStore();
  const { user, clearSession } = useAuthStore();

  const isLight = theme === 'light';

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between px-2 mb-5">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5"
          >
            <div className="h-8 w-8 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <div className="font-semibold tracking-tight text-sm">ShipShape</div>
              <div className="text-[11px] text-slate-400">Quality Control OS</div>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 rounded text-slate-400 hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="space-y-4" aria-label="Primary Navigation">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {group.label}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                        active
                          ? 'bg-emerald-500/15 text-emerald-400 font-semibold border border-emerald-500/30'
                          : isLight
                          ? 'text-slate-600 hover:bg-slate-100'
                          : 'text-slate-300 hover:bg-slate-800/60'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className="pt-4 mt-4 border-t border-slate-800/60 space-y-2.5">
        <div className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg ss-inset">
          <div className="flex items-center gap-2 min-w-0">
            <div className="h-7 w-7 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 shrink-0">
              <User className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-medium truncate">{user?.name ?? 'Guest Evaluator'}</div>
              <div className="text-[10px] text-slate-400 truncate">
                {user ? user.email : 'Demo Mode'}
              </div>
            </div>
          </div>
          {user ? (
            <button
              type="button"
              onClick={clearSession}
              aria-label="Sign out"
              className="p-1.5 rounded text-slate-400 hover:text-rose-400"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          ) : (
            <Link
              href="/login"
              aria-label="Sign in"
              className="p-1.5 rounded text-emerald-400 hover:bg-emerald-500/10"
            >
              <LogIn className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-2 gap-1 p-1 rounded-lg ss-inset">
          <button
            type="button"
            onClick={() => setExperienceMode('beginner')}
            className={`flex items-center justify-center gap-1 py-1.5 rounded text-[11px] font-medium transition ${
              experienceMode === 'beginner'
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Beginner
          </button>
          <button
            type="button"
            onClick={() => setExperienceMode('engineering')}
            className={`flex items-center justify-center gap-1 py-1.5 rounded text-[11px] font-medium transition ${
              experienceMode === 'engineering'
                ? 'bg-sky-500 text-slate-950'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="h-3 w-3" aria-hidden="true" />
            Engineer
          </button>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="w-full flex items-center justify-center gap-2 py-1.5 rounded-lg border border-slate-700/60 text-xs font-medium hover:bg-slate-800/40 transition"
        >
          {isLight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          {isLight ? 'Dark Theme' : 'Light Theme'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block w-64 shrink-0 border-r px-3.5 py-4 ${
          isLight ? 'bg-white border-slate-200' : 'bg-[#0b111e] border-slate-800/80'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            className={`relative w-64 max-w-[85vw] h-full border-r px-3.5 py-4 overflow-y-auto ${
              isLight ? 'bg-white border-slate-200' : 'bg-[#0b111e] border-slate-800'
            }`}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-slate-800/70">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="p-1.5 rounded-lg border border-slate-700/70"
          >
            <Menu className="h-4 w-4" />
          </button>
          <span className="text-sm font-semibold">ShipShape</span>
          <span className="text-[11px] text-emerald-400 font-medium capitalize">
            {experienceMode}
          </span>
        </header>

        <main className="flex-1 p-5 lg:p-7 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
