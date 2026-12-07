'use client';

import { create } from 'zustand';
import type { ExperienceMode } from '@shipshape/shared-types';

interface AppState {
  experienceMode: ExperienceMode;
  theme: 'dark' | 'light';
  setExperienceMode: (mode: ExperienceMode) => void;
  toggleTheme: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  experienceMode: 'beginner',
  theme: 'dark',
  setExperienceMode: (experienceMode) => set({ experienceMode }),
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
}));
