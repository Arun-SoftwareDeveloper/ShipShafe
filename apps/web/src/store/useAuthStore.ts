'use client';

import { create } from 'zustand';
import type { AuthUserDTO, WorkspaceDTO } from '@shipshape/shared-types';

interface AuthState {
  token: string | null;
  user: AuthUserDTO | null;
  workspaces: WorkspaceDTO[];
  setSession: (token: string, user: AuthUserDTO, workspaces?: WorkspaceDTO[]) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  workspaces: [],
  setSession: (token, user, workspaces = []) => set({ token, user, workspaces }),
  clearSession: () => set({ token: null, user: null, workspaces: [] }),
}));
