'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { ToastViewport } from '@/components/ui/FeedbackSystem';

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const theme = useAppStore((s) => s.theme);

  return (
    <QueryClientProvider client={queryClient}>
      <div className={theme === 'light' ? 'light min-h-screen' : 'min-h-screen'}>
        {children}
        <ToastViewport />
      </div>
    </QueryClientProvider>
  );
}
